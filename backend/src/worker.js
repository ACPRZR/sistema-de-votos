const { Worker } = require('bullmq');
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

const connection = {
    url: process.env.REDIS_URL || 'redis://localhost:6379'
};

const worker = new Worker('votes', async job => {
    const { ronda_id, candidato_id, usuario_id, hash_auditoria } = job.data;

    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        // Check if user already voted in this round (Double check, though DB has unique constraint)
        const checkVote = await client.query(
            'SELECT id FROM votos WHERE usuario_id = $1 AND ronda_id = $2',
            [usuario_id, ronda_id]
        );

        if (checkVote.rows.length > 0) {
            throw new Error('User already voted in this round');
        }

        // Insert vote
        await client.query(
            'INSERT INTO votos (ronda_id, candidato_id, usuario_id, hash_auditoria) VALUES ($1, $2, $3, $4)',
            [ronda_id, candidato_id, usuario_id, hash_auditoria]
        );

        await client.query('COMMIT');
        console.log(`Vote processed for user ${usuario_id} in round ${ronda_id}`);
        return { status: 'success' };
    } catch (err) {
        await client.query('ROLLBACK');
        console.error(`Error processing vote: ${err.message}`);
        throw err;
    } finally {
        client.release();
    }
}, { connection });

worker.on('completed', job => {
    console.log(`Job ${job.id} completed!`);
});

worker.on('failed', (job, err) => {
    console.log(`Job ${job.id} failed with ${err.message}`);
});

console.log('Worker started...');
