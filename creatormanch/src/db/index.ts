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
};

function createDb(): Database {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Use the transaction pooler URI (port 6543) for runtime.",
    );
  }

  const client =
    globalForDb.__cmSql ??
    postgres(connectionString, { prepare: false, max: 10 });

  if (process.env.NODE_ENV !== "production") {
    globalForDb.__cmSql = client;
  }

  return drizzle(client, { schema });
}

export const db: Database = new Proxy({} as Database, {
  get(_target, prop, receiver) {
    const instance = globalForDb.__cmDb ?? createDb();
    globalForDb.__cmDb = instance;
    return Reflect.get(instance, prop, receiver);
  },
});
