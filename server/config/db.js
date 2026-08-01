import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer = null;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/voluntra';
  
  try {
    // Set connection timeout to 3 seconds so we don't hang if local mongo is down
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    console.log(`[Database] Connected to MongoDB at ${uri}`);
  } catch (err) {
    console.warn(`[Database] Standard MongoDB connection failed (${err.message}). Starting MongoMemoryServer...`);
    try {
      mongoServer = await MongoMemoryServer.create();
      const memoryUri = mongoServer.getUri();
      await mongoose.connect(memoryUri);
      console.log(`[Database] Successfully connected to MongoMemoryServer at ${memoryUri}`);
    } catch (memoryErr) {
      console.error(`[Database] MongoMemoryServer error:`, memoryErr);
      process.exit(1);
    }
  }
};
