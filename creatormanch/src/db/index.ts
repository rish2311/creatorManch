import "server-only";

import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

/**
 * Runtime Drizzle uses DATABASE_URL (typically the Supabase pooler role).
 * That role bypasses RLS. App authorization is 100% DAL + ownership checks.
 * RLS + revoke on anon/authenticated is defense-in-depth for PostgREST only.
 */

export type Database = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as {
  __cmSql?: ReturnType<typeof postgres>;
  __cmDb?: Database;
  __cmDbUrl?: string;
};

function getOrCreateDb(): Database {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Use the transaction pooler URI (port 6543) for runtime.",
    );
  }

  if (globalForDb.__cmDb && globalForDb.__cmDbUrl === connectionString) {
    return globalForDb.__cmDb;
  }

  if (globalForDb.__cmSql) {
    void globalForDb.__cmSql.end({ timeout: 0 }).catch(() => {});
  }

  const client = postgres(connectionString, { prepare: false, max: 10 });
  const instance = drizzle(client, { schema });

  globalForDb.__cmSql = client;
  globalForDb.__cmDb = instance;
  globalForDb.__cmDbUrl = connectionString;

  return instance;
}

export const db: Database = new Proxy({} as Database, {
  get(_target, prop, receiver) {
    const instance = getOrCreateDb();
    return Reflect.get(instance, prop, receiver);
  },
});
