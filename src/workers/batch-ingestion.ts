/**
 * Batch Ingestion Worker
 * Processes internal queue and performs bulk DB inserts
 */

import { Worker, Job } from 'bullmq';
import { config } from '../config';
import { getCoreDatabase } from '../database/manager';
import { bulkInsertOrUpdateProperties } from '../database/bulk-operations';
import { IngestionPayload } from '@landomo/core';

/**
 * Start batch ingestion worker
 */
export function startBatchIngestionWorker() {
  const worker = new Worker<IngestionPayload>(
    'ingest-property',
    async (job: Job<IngestionPayload>) => {
      const payload = job.data;

      try {
        // Get country-specific Core DB
        const db = getCoreDatabase(payload.country);

        // For single job, create array of 1
        const result = await bulkInsertOrUpdateProperties(db, [payload]);

        return {
          success: true,
          country: payload.country,
          portal: payload.portal,
          ...result,
        };
      } catch (error) {
        console.error(`Failed to ingest property:`, error);
        throw error; // Will trigger retry
      }
    },
    {
      connection: {
        host: config.redis.host,
        port: config.redis.port,
        password: config.redis.password,
      },
      concurrency: config.batch.workers,
      limiter: {
        max: 10,
        duration: 1000,
      },
    }
  );

  worker.on('completed', (job) => {
    console.log(`Job ${job.id} completed:`, job.returnvalue);
  });

  worker.on('failed', (job, err) => {
    console.error(`Job ${job?.id} failed:`, err);
  });

  return worker;
}
