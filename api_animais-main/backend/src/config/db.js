import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../../.env') });

const { Pool } = pg;

const pool = new Pool({
  user: process.env.PGUSER || 'postgres',
  host: process.env.PGHOST || 'localhost',
  database: process.env.PGDATABASE || 'animais',
  password: process.env.PGPASSWORD || 'postgres',
  port: process.env.PGPORT ? Number(process.env.PGPORT) : 5432,
});

const query = (text, params) => pool.query(text, params);

export default query;