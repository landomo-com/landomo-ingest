/**
 * Landomo Core Service
 * Centralized REST API for property data ingestion
 */

import Fastify from 'fastify';
import { config } from './config';
import { ingestRoute } from './routes/ingest';
import { bulkIngestRoute } from './routes/bulk-ingest';
import { healthRoute } from './routes/health';
import { errorHandler } from './middleware/error-handler';
import { authMiddleware } from './middleware/auth';

const fastify = Fastify({
  logger: true,
});

// Middleware
fastify.addHook('onRequest', authMiddleware);
fastify.setErrorHandler(errorHandler);

// Routes
fastify.register(healthRoute);
fastify.register(ingestRoute);
fastify.register(bulkIngestRoute);

// Start server
async function start() {
  try {
    await fastify.listen({
      port: config.port,
      host: config.host,
    });

    console.log(`Core Service running on http://${config.host}:${config.port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

start();
