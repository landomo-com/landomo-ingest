/**
 * Bulk Property Ingestion Route
 * POST /api/v1/properties/bulk-ingest
 */

import { FastifyInstance } from 'fastify';
import { getInternalQueue } from '../queue/internal-queue';

interface BulkIngestBody {
  portal: string;
  country: string;
  properties: any[];
}

export async function bulkIngestRoute(fastify: FastifyInstance) {
  fastify.post<{ Body: BulkIngestBody }>(
    '/api/v1/properties/bulk-ingest',
    async (request, reply) => {
      const { portal, country, properties } = request.body;

      if (!portal || !country || !Array.isArray(properties)) {
        return reply.status(400).send({
          error: 'ValidationError',
          message: 'Missing required fields',
          required: ['portal', 'country', 'properties (array)'],
        });
      }

      if (properties.length === 0) {
        return reply.status(400).send({
          error: 'ValidationError',
          message: 'Properties array cannot be empty',
        });
      }

      try {
        const queue = getInternalQueue();

        // Add all properties to queue
        const jobs = properties.map((prop) => ({
          name: 'ingest-property',
          data: {
            portal,
            portal_id: prop.portal_id,
            country,
            data: prop.data,
            raw_data: prop.raw_data,
          },
          opts: {
            attempts: 3,
            backoff: {
              type: 'exponential',
              delay: 2000,
            },
          },
        }));

        await queue.addBulk(jobs);

        return reply.status(202).send({
          status: 'accepted',
          message: `${properties.length} properties queued for ingestion`,
        });
      } catch (error: any) {
        request.log.error(error);
        return reply.status(500).send({
          error: 'InternalServerError',
          message: 'Failed to queue properties for ingestion',
        });
      }
    }
  );
}
