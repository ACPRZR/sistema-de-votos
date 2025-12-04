const dns = require('dns');

console.log('Testing DNS resolution...');

const hosts = [
    'google.com',
    'github.com',
    'db.xqteeohxhfxiyfonpvxl.supabase.co'
];

hosts.forEach(host => {
    dns.lookup(host, (err, address, family) => {
        if (err) {
            console.error(`❌ Failed to resolve ${host}: ${err.message}`);
        } else {
            console.log(`✅ Resolved ${host} to ${address} (IPv${family})`);
        }
    });
});
