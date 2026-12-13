import 'dotenv/config';
import jwt from '@fastify/jwt';
import Fastify from 'fastify';
import { prisma } from './lib/prisma.js';
import { authRoutes } from './routes/auth.js';

export function buildApp() {
  const app = Fastify({ logger: true });

  app.register(jwt, { secret: process.env.JWT_SECRET! });

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/health/db', async () => {
    await prisma.$queryRaw`SELECT 1`;
    return { status: 'ok', database: 'connected' };
  });

  app.register(authRoutes, { prefix: '/auth' });

  return app;
}