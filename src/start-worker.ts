/**
 * Start Batch Ingestion Worker
 * Entry point for running the batch processing worker
 */

import { startBatchIngestionWorker } from './workers/batch-ingestion';

console.log('🔄 Starting Batch Ingestion Worker...');

const worker = startBatchIngestionWorker();

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('Received SIGTERM, closing worker...');
  await worker.close();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('Received SIGINT, closing worker...');
  await worker.close();
  process.exit(0);
});

console.log('✅ Batch Ingestion Worker started successfully');
