const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../backend/.env') });

const SQL_FILE = path.join(__dirname, '../backend/migrations/init.sql');

async function setup() {
    const dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) {
        console.error('Error: DATABASE_URL is not configured in backend/.env');
        process.exit(1);
    }

    console.log('Attempting connection to:', dbUrl.replace(/:([^:@]+)@/, ':****@'));

    const pool = new Pool({
        connectionString: dbUrl,
        ssl: {
            rejectUnauthorized: false
        },
        connectionTimeoutMillis: 5000
    });

    try {
        const client = await pool.connect();
        console.log('Connected to database successfully!');

        const sqlContent = fs.readFileSync(SQL_FILE, 'utf8');

        console.log('Applying migrations...');
        await client.query(sqlContent);

        console.log('Migrations applied successfully!');
        client.release();
    } catch (err) {
        console.error('Connection Error Details:', err);
        if (err.code === 'ENOTFOUND') {
            console.error('DNS Error: Could not resolve hostname. Check your internet connection or the hostname.');
        }
    } finally {
        await pool.end();
    }
}

setup();
