
import 'dotenv/config';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    'DATABASE_URL is missing. Configure the local PostgreSQL connection in the project root .env file.',
  );
}

export const dbPool = new Pool({
  connectionString,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: true } : false,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
  application_name: 'PropConnect',
});

dbPool.on('error', (error) => {
  console.error('[PropConnect] Unexpected PostgreSQL pool error:', error.message);
});

export async function verifyDatabaseConnection(): Promise<void> {
  const client = await dbPool.connect();

  try {
    await client.query('SELECT 1');
  } finally {
    client.release();
  }
}
