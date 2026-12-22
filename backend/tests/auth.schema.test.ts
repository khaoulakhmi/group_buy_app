
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  requestOtpSchema,
  verifyOtpSchema,
  profileSchema,
  refreshTokenSchema,
} from '../src/modules/auth/auth.schema.js';

// Phone number validation
test('accepts a valid Algerian phone number', () => {
  const result = requestOtpSchema.parse({
    phone: '0551234567',
  });

  assert.equal(result.phone, '0551234567');
});

test('normalizes international phone numbers', () => {
  const result = requestOtpSchema.parse({
    phone: '+213551234567',
  });

  assert.equal(result.phone, '0551234567');
});

test('rejects an invalid phone number', () => {
  const result = requestOtpSchema.safeParse({
    phone: '12345',
  });

  assert.equal(result.success, false);
});

// OTP validation
test('accepts a six-digit OTP', () => {
  const result = verifyOtpSchema.safeParse({
    phone: '0551234567',
    code: '012345',
  });

  assert.equal(result.success, true);
});

test('rejects an invalid OTP format', () => {
  const result = verifyOtpSchema.safeParse({
    phone: '0551234567',
    code: 'ABC123',
  });

  assert.equal(result.success, false);
});

// Profile validation
test('accepts valid profile information', () => {
  const result = profileSchema.safeParse({
    firstName: 'Test',
    lastName: 'Customer',
    city: 'Relizane',
    interests: [],
    offersOptIn: false,
  });

  assert.equal(result.success, true);
});

test('rejects unexpected role modification', () => {
  const result = profileSchema.safeParse({
    firstName: 'Test',
    lastName: 'Customer',
    city: 'Relizane',
    role: 'ADMIN',
  });

  assert.equal(result.success, false);
});

// Refresh token validation
test('accepts a valid refresh token format', () => {
  const result = refreshTokenSchema.safeParse({
    refreshToken: 'a'.repeat(64),
  });

  assert.equal(result.success, true);
});

test('rejects an invalid refresh token format', () => {
  const result = refreshTokenSchema.safeParse({
    refreshToken: 'invalid-token',
  });

  assert.equal(result.success, false);
});
