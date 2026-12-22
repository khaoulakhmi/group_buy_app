
import test from 'node:test';
import assert from 'node:assert/strict';

import { randomInt } from 'node:crypto';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { parse } from 'dotenv';

import type { AddressInfo } from 'node:net';

// Load the isolated test environment
const testEnv = parse(
  readFileSync('.env.test')
);

const databaseUrl = testEnv.DATABASE_URL;

assert.ok(
  databaseUrl,
  'Missing test DATABASE_URL'
);

const database = new URL(databaseUrl);

assert.equal(
  database.pathname,
  '/ouarsenis_test'
);

assert.ok(
  ['localhost', '127.0.0.1'].includes(
    database.hostname
  )
);

assert.equal(testEnv.NODE_ENV, 'development');
assert.equal(testEnv.OTP_DEV_LOG, 'true');

Object.assign(process.env, testEnv);

// Import application after loading test environment
const { app } = await import('../src/app.js');

const { prisma } = await import(
  '../src/lib/prisma.js'
);

const { createSession } = await import(
  '../src/modules/auth/token.service.js'
);

interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

interface ApiResponse extends Partial<TokenPair> {
  ok?: boolean;
  error?: string;
  user?: {
    id: string;
    phone: string;
    role: string;
  };
  isProfileComplete?: boolean;
}

test('authentication integration workflow', async (t) => {
  // Generate an isolated test phone number
  const phone =
    '055' +
    randomInt(0, 10_000_000)
      .toString()
      .padStart(7, '0');

  // Start a temporary local API server
  const server = app.listen(0, '127.0.0.1');

  await once(server, 'listening');

  const address = server.address() as AddressInfo;

  const baseUrl =
    `http://127.0.0.1:${address.port}/api/auth`;

  // Capture development OTP without printing it
  let generatedOtp = '';

  t.mock.method(console, 'log', (...args: unknown[]) => {
    const message = String(args[0]);

    const match = message.match(
      /OTP for \d+: (\d{6})/
    );

    if (match?.[1]) {
      generatedOtp = match[1];
    }
  });

  // Reusable HTTP request helper
  async function request(
    path: string,
    method = 'GET',
    body?: object,
    token?: string
  ) {
    const response = await fetch(
      `${baseUrl}${path}`,
      {
        method,

        headers: {
          'Content-Type': 'application/json',

          ...(token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {}),
        },

        ...(body
          ? {
              body: JSON.stringify(body),
            }
          : {}),
      }
    );

    return {
      status: response.status,
      body: await response.json() as ApiResponse,
    };
  }

  try {
    // Test 1: Request OTP
    const otpResponse = await request(
      '/request-otp',
      'POST',
      { phone }
    );

    assert.equal(otpResponse.status, 200);
    assert.match(generatedOtp, /^\d{6}$/);

    // Test 2: Resend cooldown
    const resend = await request(
      '/request-otp',
      'POST',
      { phone }
    );

    assert.equal(resend.status, 429);

    // Test 3: Incorrect OTP
    const incorrectCode =
      generatedOtp === '000000'
        ? '111111'
        : '000000';

    const invalidOtp = await request(
      '/verify-otp',
      'POST',
      {
        phone,
        code: incorrectCode,
      }
    );

    assert.equal(invalidOtp.status, 400);

    // Test 4: Successful authentication
    const login = await request(
      '/verify-otp',
      'POST',
      {
        phone,
        code: generatedOtp,
      }
    );

    assert.equal(login.status, 200);

    assert.ok(login.body.accessToken);
    assert.ok(login.body.refreshToken);
    assert.ok(login.body.user);

    const user = login.body.user;
    const accessToken = login.body.accessToken;
    const refreshToken = login.body.refreshToken;

    assert.equal(user.phone, phone);
    assert.equal(user.role, 'CUSTOMER');

    // Test 5: OTP reuse prevention
    const otpReuse = await request(
      '/verify-otp',
      'POST',
      {
        phone,
        code: generatedOtp,
      }
    );

    assert.equal(otpReuse.status, 400);

    // Test 6: Unauthorized request
    const unauthorized = await request('/me');

    assert.equal(unauthorized.status, 401);

    // Test 7: Authenticated request
    const me = await request(
      '/me',
      'GET',
      undefined,
      accessToken
    );

    assert.equal(me.status, 200);

    // Test 8: Profile completion
    const profile = await request(
      '/profile',
      'PATCH',
      {
        firstName: 'Test',
        lastName: 'Customer',
        city: 'Relizane',
        interests: [],
        offersOptIn: false,
      },
      accessToken
    );

    assert.equal(profile.status, 200);

    assert.equal(
      profile.body.isProfileComplete,
      true
    );

    // Test 9: Refresh token rotation
    const refreshed = await request(
      '/refresh',
      'POST',
      { refreshToken }
    );

    assert.equal(refreshed.status, 200);
    assert.ok(refreshed.body.accessToken);
    assert.ok(refreshed.body.refreshToken);

    assert.ok(
      refreshed.body.refreshToken !== refreshToken
    );

    // Test 10: Refresh token reuse detection
    const reuse = await request(
      '/refresh',
      'POST',
      { refreshToken }
    );

    assert.equal(reuse.status, 401);

    // Test 11: Revoked Access Token
    const revokedAccess = await request(
      '/me',
      'GET',
      undefined,
      refreshed.body.accessToken
    );

    assert.equal(revokedAccess.status, 401);

    // Test 12: Revoked Refresh Token
    const revokedRefresh = await request(
      '/refresh',
      'POST',
      {
        refreshToken: refreshed.body.refreshToken,
      }
    );

    assert.equal(revokedRefresh.status, 401);

    // Create a new session for logout testing
    const session = await prisma.$transaction(
      (tx) =>
        createSession(tx, user.id, 'CUSTOMER')
    );

    // Test 13: Logout
    const logout = await request(
      '/logout',
      'POST',
      undefined,
      session.accessToken
    );

    assert.equal(logout.status, 200);

    const afterLogout = await request(
      '/me',
      'GET',
      undefined,
      session.accessToken
    );

    assert.equal(afterLogout.status, 401);

    // Create two independent device sessions
    const device1 = await prisma.$transaction(
      (tx) =>
        createSession(tx, user.id, 'CUSTOMER')
    );

    const device2 = await prisma.$transaction(
      (tx) =>
        createSession(tx, user.id, 'CUSTOMER')
    );

    // Test 14: Logout from all devices
    const logoutAll = await request(
      '/logout-all',
      'POST',
      undefined,
      device1.accessToken
    );

    assert.equal(logoutAll.status, 200);

    for (const device of [device1, device2]) {
      const result = await request(
        '/me',
        'GET',
        undefined,
        device.accessToken
      );

      assert.equal(result.status, 401);
    }

    // Test 15: IP-based rate limiting
    let lastStatus = 0;

    for (let i = 0; i < 11; i++) {
      const result = await request(
        '/request-otp',
        'POST',
        { phone: '123' }
      );

      lastStatus = result.status;
    }

    assert.equal(lastStatus, 429);

  } finally {
    // Close the temporary server
    await new Promise<void>((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });

    // Delete only our test records
    try {
      await prisma.otpCode.deleteMany({
        where: { phone },
      });

      await prisma.user.deleteMany({
        where: { phone },
      });
    } finally {
      await prisma.$disconnect();
    }
  }
});
