/**
 * Multi-Database Connection Manager
 * Manages connections to Core DBs (one per country)
 */

import { Pool } from 'pg';
import { config } from '../config';

const pools: Map<string, Pool> = new Map();

/**
 * Get database connection for a specific country
 */
export function getCoreDatabase(country: string): Pool {
  const dbName = `landomo_${country.toLowerCase().replace(/\s+/g, '_')}`;

  if (!pools.has(dbName)) {
    const pool = new Pool({
      host: config.database.host,
      port: config.database.port,
      user: config.database.user,
      password: config.database.password,
      database: dbName,
      max: config.database.maxConnections,
    });

    pools.set(dbName, pool);
  }

  return pools.get(dbName)!;
}

/**
 * Close all database connections
 */
export async function closeAllDatabases() {
  const closePromises = Array.from(pools.values()).map((pool) => pool.end());
  await Promise.all(closePromises);
  pools.clear();
}
