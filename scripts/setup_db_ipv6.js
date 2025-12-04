const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../backend/.env') });

const SQL_FILE = path.join(__dirname, '../backend/migrations/init.sql');

// Hardcoded IPv6 address from nslookup
const IPV6_HOST = '[2600:1f16:1cd0:3318:9081:173f:97d7:73df]';
const DB_URL = process.env.DATABASE_URL.replace('db.xqteeohxhfxiyfonpvxl.supabase.co', IPV6_HOST);

async function setup() {
    console.log('Using Hardcoded IPv6 URL:', DB_URL.replace(/:([^:@]+)@/, ':****@'));

    const pool = new Pool({
        connectionString: DB_URL,
        ssl: {
            rejectUnauthorized: false
        },
        connectionTimeoutMillis: 10000
    });

    try {
        const client = await pool.connect();
        console.log('✅ Connected to database successfully via IPv6!');

        const sqlContent = fs.readFileSync(SQL_FILE, 'utf8');

        console.log('Applying migrations...');
        await client.query(sqlContent);

        console.log('Migrations applied successfully!');
        client.release();
    } catch (err) {
        console.error('❌ Connection Error:', err.message);
        console.error('Full Error:', err);
    } finally {
        await pool.end();
    }
}

setup();
