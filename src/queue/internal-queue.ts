/**
 * Internal Queue for Batch Processing
 */

import { Queue } from 'bullmq';
import { config } from '../config';

let queue: Queue | null = null;

export function getInternalQueue(): Queue {
  if (!queue) {
    queue = new Queue('ingest-property', {
      connection: {
        host: config.redis.host,
        port: config.redis.port,
        password: config.redis.password,
      },
      defaultJobOptions: {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 2000,
        },
        removeOnComplete: {
          count: 1000,
          age: 86400, // 24 hours
        },
        removeOnFail: {
          count: 5000,
        },
      },
    });
  }

  return queue;
}

export async function closeQueue() {
  if (queue) {
    await queue.close();
    queue = null;
  }
}
