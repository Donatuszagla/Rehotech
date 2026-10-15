import mongoose from 'mongoose';
import dns from 'dns';

// Ensure reliable SRV resolution on Windows networks / mobile hotspots
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch {
  // Ignore in environments where setServers is restricted
}

let isConnected = false;

export function getIsConnected(): boolean {
  return isConnected;
}

export async function connectDB(): Promise<void> {
  if (isConnected) return;

  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error('❌ MONGODB_URI is not defined in backend/.env — database features disabled.');
    return;
  }

  try {
    await mongoose.connect(uri, {
      dbName: process.env.MONGODB_DB_NAME || 'rehotechgh',
      serverSelectionTimeoutMS: 10000, // 10s timeout — fail fast for better DX
      connectTimeoutMS: 10000,
    });

    isConnected = true;
    console.log(`✅ MongoDB Atlas Connected → ${mongoose.connection.host}`);

    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB runtime error:', err.message);
      isConnected = false;
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected. Reconnect will be attempted automatically.');
      isConnected = false;
    });

    mongoose.connection.on('reconnected', () => {
      console.log('🔄 MongoDB reconnected successfully.');
      isConnected = true;
    });
  } catch (error: any) {
    console.error('\n❌ MongoDB Atlas connection FAILED.');
    console.error('   Reason:', error?.message || error);
    console.error('   ──────────────────────────────────────────');
    console.error('   ▶  Check: Network Access in Atlas (allow your IP or 0.0.0.0/0)');
    console.error('   ▶  Check: MONGODB_URI in backend/.env is correct');
    console.error('   ▶  Server will start without database (limited functionality)\n');
    // Do NOT throw — allow server to boot and serve health/graphql with fallback data
  }
}

export async function disconnectDB(): Promise<void> {
  if (!isConnected) return;
  await mongoose.connection.close();
  isConnected = false;
  console.log('🔌 MongoDB connection closed gracefully.');
}

export default mongoose;
