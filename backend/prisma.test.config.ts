
import { readFileSync } from 'node:fs';
import { parse } from 'dotenv';
import { defineConfig } from 'prisma/config';

const testEnv = parse(
  readFileSync('.env.test')
);

const databaseUrl = testEnv.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    'Missing test DATABASE_URL'
  );
}

const url = new URL(databaseUrl);

// Protect the development database
if (
  url.pathname !== '/ouarsenis_test' ||
  !['localhost', '127.0.0.1'].includes(url.hostname)
) {
  throw new Error(
    'Tests must use the local ouarsenis_test database'
  );
}

export default defineConfig({
  schema: 'prisma/schema.prisma',

  migrations: {
    path: 'prisma/migrations',
  },

  datasource: {
    url: databaseUrl,
  },
});
