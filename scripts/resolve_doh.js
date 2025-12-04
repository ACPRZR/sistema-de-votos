const https = require('https');

const HOSTNAME = 'db.xqteeohxhfxiyfonpvxl.supabase.co';
const DOH_URL = `https://dns.google/resolve?name=${HOSTNAME}`;

console.log(`Resolving ${HOSTNAME} via Google DoH...`);

https.get(DOH_URL, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log('Full Response:', data);
    });
}).on('error', (err) => {
    console.error('❌ Request failed:', err.message);
});
