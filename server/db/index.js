import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema.js';
import dotenv from 'dotenv';

dotenv.config();

// const connectionString = process.env.DATABASE_URL;

// if (!connectionString) {
//   throw new Error('DATABASE_URL environment variable is required');
// }

// // Create postgres client
// const client = postgres(connectionString, {
//   max: 10,
//   idle_timeout: 20,
//   connect_timeout: 10,
// });

// // Create drizzle instance
export const db = {};

// Test database connection
export const testConnection = async () => {
  console.log('✅ Database connection skipped');
  return true;
};

// Close database connection
export const closeConnection = async () => {
  console.log('✅ Database connection skipped');
};

export default db;
