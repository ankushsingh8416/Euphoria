import mongoose from "mongoose";

// Reuse one connection across hot reloads and serverless invocations.
const cached = (global.mongoose ??= { conn: null, promise: null });

async function dbConnect() {
  if (cached.conn) return cached.conn;

  // Checked here, not at import, so `next build` works without DB credentials.
  if (!process.env.MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable");
  }

  cached.promise ??= mongoose
    .connect(process.env.MONGODB_URI, { bufferCommands: false, maxPoolSize: 10 })
    .catch((err) => {
      cached.promise = null;
      throw err;
    });

  cached.conn = await cached.promise;
  return cached.conn;
}

export default dbConnect;
