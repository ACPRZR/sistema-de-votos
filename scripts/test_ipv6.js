const dns = require('dns');
const net = require('net');

const HOST = 'db.xqteeohxhfxiyfonpvxl.supabase.co';

console.log(`Looking up ${HOST}...`);

// Lookup IPv6
dns.lookup(HOST, { family: 6 }, (err, address, family) => {
    if (err) {
        console.error('❌ IPv6 Lookup failed:', err.message);
    } else {
        console.log(`✅ IPv6 Address: ${address}`);
        testConnection(address, 6);
    }
});

// Lookup IPv4
dns.lookup(HOST, { family: 4 }, (err, address, family) => {
    if (err) {
        console.error('❌ IPv4 Lookup failed:', err.message);
    } else {
        console.log(`✅ IPv4 Address: ${address}`);
        testConnection(address, 4);
    }
});

function testConnection(address, family) {
    console.log(`Testing TCP connection to ${address} (IPv${family})...`);
    const socket = new net.Socket();
    socket.connect(5432, address, () => {
        console.log(`✅ Connected successfully to ${address} (IPv${family})`);
        socket.destroy();
    });
    socket.on('error', (err) => {
        console.error(`❌ Connection failed to ${address} (IPv${family}):`, err.message);
    });
}
