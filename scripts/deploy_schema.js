const fs = require('fs');
const path = require('path');
const https = require('https');

const PROJECT_REF = 'xqteeohxhfxiyfonpvxl';
const TOKEN = 'sbp_80830002893b2f43f6529abec1fa397a1f3aa2ac';
const SQL_FILE = path.join(__dirname, '../backend/migrations/init.sql');

const sqlContent = fs.readFileSync(SQL_FILE, 'utf8');

const data = JSON.stringify({
    query: sqlContent
});

const options = {
    hostname: 'api.supabase.com',
    path: `/v1/projects/${PROJECT_REF}/query`,
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${TOKEN}`,
        'Content-Length': data.length
    }
};

const req = https.request(options, (res) => {
    let responseBody = '';

    res.on('data', (chunk) => {
        responseBody += chunk;
    });

    res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
            console.log('Migration applied successfully!');
            console.log(responseBody);
        } else {
            console.error(`Failed to apply migration. Status: ${res.statusCode}`);
            console.error(responseBody);
            process.exit(1);
        }
    });
});

req.on('error', (error) => {
    console.error('Error making request:', error);
    process.exit(1);
});

req.write(data);
req.end();
