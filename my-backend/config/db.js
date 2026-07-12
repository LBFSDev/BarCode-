import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// const pool = new pg.Pool({
//   connectionString: process.env.DATABASE_URL,
  
// });

// PostgreSQL connection
const pool = new pg.Pool({
  user: "postgres",
  host: "localhost",
  database: "POS",
  password: "password",
  port: 5432,
});

// 1. Crucial: Make sure "export" is written right here!
export const query = (text, params) => pool.query(text, params);

// 2. Export the pool itself as the default export (used by transactions)
export default pool;