const https = require('https');

const TOKEN = 'sbp_80830002893b2f43f6529abec1fa397a1f3aa2ac';

const options = {
    hostname: 'api.supabase.com',
    path: '/v1/projects',
    method: 'GET',
    headers: {
        'Authorization': `Bearer ${TOKEN}`,
        'Content-Type': 'application/json'
    }
};

const req = https.request(options, (res) => {
    let responseBody = '';

    res.on('data', (chunk) => {
        responseBody += chunk;
    });

    res.on('end', () => {
        try {
            const projects = JSON.parse(responseBody);
            console.log('Projects:', JSON.stringify(projects, null, 2));
        } catch (e) {
            console.log('Raw Body:', responseBody);
        }
    });
});

req.on('error', (error) => {
    console.error('Error:', error);
});

req.end();
