import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema.js";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is required");
}

// postgres-js client — max 20 connections, idle timeout 30s
const queryClient = postgres(connectionString, {
  max: 20,
  idle_timeout: 30,
  connect_timeout: 10,
  prepare: false, // drizzle handles prepared statements
});

export const db = drizzle(queryClient, { schema });

export type DB = typeof db;

export * from "./schema.js";
