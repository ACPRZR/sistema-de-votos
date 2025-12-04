const { voteQueue } = require('../queue');
const crypto = require('crypto');

async function routes(fastify, options) {
    fastify.post('/vote', async (request, reply) => {
        const { ronda_id, candidato_id, usuario_id } = request.body;

        if (!ronda_id || !candidato_id || !usuario_id) {
            return reply.code(400).send({ error: 'Missing required fields' });
        }

        // Generate audit hash
        const hash_auditoria = crypto.createHash('sha256')
            .update(`${usuario_id}:${candidato_id}:${ronda_id}:${Date.now()}`)
            .digest('hex');

        try {
            await voteQueue.add('process-vote', {
                ronda_id,
                candidato_id,
                usuario_id,
                hash_auditoria
            });

            return { status: 'queued', message: 'Vote received and queued for processing', hash: hash_auditoria };
        } catch (err) {
            fastify.log.error(err);
            return reply.code(500).send({ error: 'Failed to queue vote' });
        }
    });
}

module.exports = routes;
