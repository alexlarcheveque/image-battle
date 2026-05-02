import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "@/db/schema";
import { env, featureFlags } from "@/lib/env";

declare global {
  // eslint-disable-next-line no-var
  var __db__: ReturnType<typeof drizzle<typeof schema>> | undefined;
  // eslint-disable-next-line no-var
  var __sql__: ReturnType<typeof postgres> | undefined;
}

function createDb() {
  if (!featureFlags.databaseEnabled || !env.DATABASE_URL) return null;
  const client = global.__sql__ ?? postgres(env.DATABASE_URL, { max: 1 });
  if (env.NODE_ENV !== "production") global.__sql__ = client;
  const instance = drizzle(client, { schema });
  if (env.NODE_ENV !== "production") global.__db__ = instance;
  return instance;
}

export const db = global.__db__ ?? createDb();

export function requireDb() {
  if (!db)
    throw new Error(
      "Database is not configured. Set DATABASE_URL in your environment.",
    );
  return db;
}

export { schema };
