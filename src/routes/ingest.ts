/**
 * Property Ingestion Route
 * POST /api/v1/properties/ingest
 */

import { FastifyInstance } from 'fastify';
import { IngestionPayload } from '@landomo/core';
import { getInternalQueue } from '../queue/internal-queue';

export async function ingestRoute(fastify: FastifyInstance) {
  fastify.post<{ Body: IngestionPayload }>('/api/v1/properties/ingest', async (request, reply) => {
    const { portal, portal_id, country, data } = request.body;

    // Quick validation
    if (!portal || !portal_id || !country || !data) {
      return reply.status(400).send({
        error: 'ValidationError',
        message: 'Missing required fields',
        required: ['portal', 'portal_id', 'country', 'data'],
      });
    }

    try {
      // Push to internal queue for batch processing
      const queue = getInternalQueue();
      await queue.add('ingest-property', request.body, {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 2000,
        },
      });

      // Respond immediately (202 Accepted)
      return reply.status(202).send({
        status: 'accepted',
        message: 'Property queued for ingestion',
      });
    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({
        error: 'InternalServerError',
        message: 'Failed to queue property for ingestion',
      });
    }
  });
}
