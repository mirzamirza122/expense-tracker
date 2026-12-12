import Fastify from 'fastify';
import { prisma } from './lib/prisma.js';

const app = Fastify({ logger: true });

app.get('/health', async () => ({ status: 'ok' }));

app.get('/health/db', async () => {
  await prisma.$queryRaw`SELECT 1`;
  return { status: 'ok', database: 'connected' };
});

app.listen({ port: 3000, host: '0.0.0.0' }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});