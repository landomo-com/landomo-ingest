/**
 * Test Setup Script
 * Verifies that the Core Service can be configured and started
 */

import { config } from './config';

console.log('🔍 Testing Core Service Configuration...\n');

console.log('Server Configuration:');
console.log(`  - Port: ${config.port}`);
console.log(`  - Host: ${config.host}`);
console.log(
  `  - API Keys: ${config.apiKeys.length > 0 ? config.apiKeys.length + ' configured' : 'NONE (WARNING!)'}`
);

console.log('\nDatabase Configuration:');
console.log(`  - Host: ${config.database.host}`);
console.log(`  - Port: ${config.database.port}`);
console.log(`  - User: ${config.database.user}`);
console.log(`  - Max Connections: ${config.database.maxConnections}`);

console.log('\nRedis Configuration:');
console.log(`  - Host: ${config.redis.host}`);
console.log(`  - Port: ${config.redis.port}`);
console.log(`  - Password: ${config.redis.password ? 'SET' : 'NOT SET'}`);

console.log('\nBatch Processing Configuration:');
console.log(`  - Batch Size: ${config.batch.size}`);
console.log(`  - Batch Timeout: ${config.batch.timeout}ms`);
console.log(`  - Workers: ${config.batch.workers}`);

console.log('\n✅ Configuration loaded successfully!\n');

// Warnings
if (config.apiKeys.length === 0) {
  console.log('⚠️  WARNING: No API keys configured! Set API_KEYS in .env file');
}

console.log('\nNext steps:');
console.log('1. Ensure PostgreSQL is running');
console.log('2. Ensure Redis is running');
console.log('3. Create databases: CREATE DATABASE landomo_australia;');
console.log('4. Apply schema: \\i ../landomo-core/src/database/schema-template-core.sql');
console.log('5. Start server: npm run dev');
console.log('6. Start worker: npm run dev:worker (in another terminal)');
