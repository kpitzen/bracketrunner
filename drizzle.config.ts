import { defineConfig } from 'drizzle-kit';
import { config } from 'dotenv';
import { resolve } from 'path';

// Determine which .env file to load based on DB_ENV environment variable
// Supports: .env.local (default), .env.dev, .env.prod
const envFile = process.env.DB_ENV 
  ? `.env.${process.env.DB_ENV}`
  : '.env.local';

// Load the appropriate environment file
config({ path: resolve(process.cwd(), envFile) });

if (!process.env.DATABASE_URL) {
  throw new Error(
    `DATABASE_URL environment variable is not set. ` +
    `Make sure ${envFile} exists and contains DATABASE_URL.`
  );
}

export default defineConfig({
  schema: './lib/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
