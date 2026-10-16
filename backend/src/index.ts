import dns from 'dns';
try { dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']); } catch {}

import express from 'express';
import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers.js';
import { connectDB, disconnectDB, getIsConnected } from './db.js';
import { seedDatabase } from './data/seedDB.js';

dotenv.config();

const app = express();
const httpServer = http.createServer(app);
const PORT = process.env.PORT || 4000;

// ── 1. Connect to MongoDB Atlas (non-fatal — server runs if DB unavailable) ──
await connectDB();

// ── 2. Seed reference data if connected (idempotent) ──────────────────────────
if (getIsConnected()) {
  await seedDatabase();
} else {
  console.log('ℹ️  Running with in-memory seed data (MongoDB not connected).');
}

// ── 3. Start Apollo GraphQL Server ─────────────────────────────────────────────
const server = new ApolloServer({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
});

await server.start();

// ── 4. CORS origins ────────────────────────────────────────────────────────────
const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://rehotechghana.netlify.app',
  ...(process.env.CORS_ORIGIN ? [process.env.CORS_ORIGIN] : []),
];

// ── 5. Mount GraphQL middleware ─────────────────────────────────────────────────
app.use(
  '/graphql',
  cors<cors.CorsRequest>({ origin: allowedOrigins, credentials: true }),
  express.json({ limit: '25mb' }),
  express.urlencoded({ extended: true, limit: '25mb' }),
  expressMiddleware(server)
);

// ── 6. Health check ─────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({
    status: 'online',
    service: 'Rehotech Ghana GraphQL API',
    database: getIsConnected() ? 'MongoDB Atlas ✅' : 'Not connected ⚠️',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
  });
});

// ── 7. Start HTTP server ────────────────────────────────────────────────────────
await new Promise<void>((resolve) => httpServer.listen({ port: PORT }, resolve));

console.log(`=======================================================`);
console.log(`🚀 REHOTECH GRAPHQL SERVER READY`);
console.log(`📡 Endpoint:    http://localhost:${PORT}/graphql`);
console.log(`🩺 Health:      http://localhost:${PORT}/health`);
console.log(`🍃 Database:    ${getIsConnected() ? 'MongoDB Atlas → rehotechgh ✅' : 'In-memory fallback ⚠️'}`);
console.log(`💼 Entity:      Rehotech Ghana Limited`);
console.log(`=======================================================`);

// ── 8. Graceful shutdown ────────────────────────────────────────────────────────
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down gracefully...');
  await server.stop();
  await disconnectDB();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await server.stop();
  await disconnectDB();
  process.exit(0);
});
