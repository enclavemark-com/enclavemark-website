import "server-only";
/**
 * Database access for the leads portal.
 *
 * - On Vercel: Postgres from Vercel → Storage (Neon). Connecting it to the project adds
 *   DATABASE_URL (or POSTGRES_URL) automatically. Uses node-postgres.
 * - On your computer (no DATABASE_URL): PGlite, a real Postgres that runs inside Node and
 *   saves to .data/pglite. Nothing to install.
 *
 * The same SQL runs on both.
 */
import fs from "node:fs";
import path from "node:path";

export type Query = <T = Record<string, unknown>>(text: string, params?: unknown[]) => Promise<T[]>;

export class DbNotConfiguredError extends Error {
  code = "db_not_configured";
}

const DATABASE_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";

const MIGRATIONS = [
  `create table if not exists leads (
     id serial primary key,
     created_at timestamptz not null default now(),
     updated_at timestamptz not null default now(),
     type text not null,
     tag text not null,
     intent text not null default '',
     locale text not null default '',
     page text not null default '',
     name text not null default '',
     org text not null default '',
     location text not null default '',
     phone text not null default '',
     email text not null default '',
     status text not null default 'New',
     notes text not null default '',
     data jsonb not null default '{}'::jsonb
   )`,
  `create index if not exists leads_created_idx on leads (created_at desc)`,
  `create index if not exists leads_tag_idx on leads (tag)`,
  `create index if not exists leads_status_idx on leads (status)`,
];

async function connect(): Promise<Query> {
  if (DATABASE_URL) {
    const { Pool } = await import("pg");
    const pool = new Pool({
      connectionString: DATABASE_URL,
      max: Number(process.env.PG_POOL_MAX) || 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    });
    // Serverless Postgres (Neon) closes idle connections when it scales down. Without this
    // handler that error is unhandled and crashes the function; the pool simply reconnects.
    pool.on("error", (err) => console.warn("[db] idle connection closed:", err.message));
    return async (text, params = []) => (await pool.query(text, params)).rows;
  }

  // Serverless hosting has no permanent disk, so a database must be connected there
  if (process.env.VERCEL) throw new DbNotConfiguredError("DATABASE_URL is not set");

  const { PGlite } = await import("@electric-sql/pglite");
  const dir = path.join(process.cwd(), ".data", "pglite");
  fs.mkdirSync(dir, { recursive: true });
  const pg = new PGlite(dir);
  return async (text, params = []) => (await pg.query(text, params)).rows as never;
}

async function migrate(query: Query) {
  for (const statement of MIGRATIONS) {
    try {
      await query(statement);
    } catch (err) {
      // Two cold starts can race on "create ... if not exists"; the loser can ignore it
      const code = (err as { code?: string }).code;
      if (code !== "42P07" && code !== "23505") throw err;
    }
  }
}

// Kept on globalThis so development hot-reloads reuse one connection / PGlite instance
const globalForDb = globalThis as unknown as { __leadsDb?: Promise<Query> };

export function db(): Promise<Query> {
  globalForDb.__leadsDb ??= connect()
    .then(async (query) => {
      await migrate(query);
      return query;
    })
    .catch((err) => {
      globalForDb.__leadsDb = undefined; // retry on the next request
      throw err;
    });
  return globalForDb.__leadsDb;
}
