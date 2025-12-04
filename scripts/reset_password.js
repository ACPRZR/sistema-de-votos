const https = require('https');

const PROJECT_REF = 'xqteeohxhfxiyfonpvxl';
const TOKEN = 'sbp_80830002893b2f43f6529abec1fa397a1f3aa2ac';
const NEW_PASSWORD = 'Svec2026_SecurePassword!' + Math.random().toString(36).slice(-4);

const data = JSON.stringify({
    password: NEW_PASSWORD
});

const options = {
    hostname: 'api.supabase.com',
    path: `/v1/projects/${PROJECT_REF}/config/database/password`,
    method: 'PUT',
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
            console.log('Password reset successfully!');
            console.log('NEW_PASSWORD:', NEW_PASSWORD);
        } else {
            console.error(`Failed to reset password. Status: ${res.statusCode}`);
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
