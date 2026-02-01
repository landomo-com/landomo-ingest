/**
 * Configuration
 */

import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  host: process.env.HOST || '0.0.0.0',

  // API Keys
  apiKeys: (process.env.API_KEYS || '').split(',').filter(Boolean),

  // Database
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USER || 'landomo',
    password: process.env.DB_PASSWORD || 'password',
    maxConnections: parseInt(process.env.DB_MAX_CONNECTIONS || '20', 10),
  },

  // Redis
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD,
  },

  // Batch processing
  batch: {
    size: parseInt(process.env.BATCH_SIZE || '100', 10),
    timeout: parseInt(process.env.BATCH_TIMEOUT || '10000', 10),
    workers: parseInt(process.env.BATCH_WORKERS || '5', 10),
  },
};
