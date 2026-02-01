/**
 * API Key Authentication Middleware
 */

import { FastifyRequest, FastifyReply } from 'fastify';
import { config } from '../config';

export async function authMiddleware(request: FastifyRequest, reply: FastifyReply) {
  // Skip auth for health endpoint
  if (request.url === '/api/v1/health') {
    return;
  }

  const authHeader = request.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return reply.status(401).send({
      error: 'Unauthorized',
      message: 'Missing or invalid Authorization header',
    });
  }

  const token = authHeader.substring(7);

  if (!config.apiKeys.includes(token)) {
    return reply.status(401).send({
      error: 'Unauthorized',
      message: 'Invalid API key',
    });
  }
}
