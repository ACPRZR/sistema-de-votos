const fastify = require('fastify')({ logger: true });
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Health check route
fastify.get('/', async (request, reply) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    return {
      status: 'ok',
      service: 'SVEC-2026 Backend',
      db_time: result.rows[0].now
    };
  } catch (err) {
    fastify.log.error(err);
    return reply.code(500).send({ status: 'error', message: 'Database connection failed' });
  }
});

// Register routes
fastify.register(require('./routes/vote'));

const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
