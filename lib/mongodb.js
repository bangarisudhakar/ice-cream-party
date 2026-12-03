import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  // Keep build-time imports safe; database access will fail with a clear message at runtime.
}

let cached = globalThis.mongooseCache;
if (!cached) cached = globalThis.mongooseCache = { conn: null, promise: null };

export default async function connectDB() {
  if (!MONGODB_URI) throw new Error("MONGODB_URI is missing. Add it to .env.local.");
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, { bufferCommands: false });
  }
  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }
  return cached.conn;
}
