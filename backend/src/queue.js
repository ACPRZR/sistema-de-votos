const { Queue } = require('bullmq');

const connection = {
    url: process.env.REDIS_URL || 'redis://localhost:6379'
};

const voteQueue = new Queue('votes', { connection });

module.exports = { voteQueue };
