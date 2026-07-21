import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
  user: process.env.PGUSER || 'postgres',
  host: process.env.PGHOST || 'localhost',
  database: process.env.PGDATABASE || 'zoo',
  password: process.env.PGPASSWORD || 'postgres',
  port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
});

const query = (text, params) => pool.query(text, params);

export default query;