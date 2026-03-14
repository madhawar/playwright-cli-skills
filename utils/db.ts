import sql, { config as SqlConfig } from 'mssql';
import { loadEnv } from '.';

let pool: sql.ConnectionPool | null = null;

const getConfig = () => {
  const env = loadEnv();

  const cfg: SqlConfig = {
    user: env.DB_USER || undefined,
    password: env.DB_PASSWORD || undefined,
    server: env.DB_HOST,
    database: env.DB_DATABASE,
    port: env.DB_PORT,
    options: {
      encrypt: true,
      trustServerCertificate: true
    }
  } as unknown as SqlConfig;

  return cfg;
};
// console.log('Database Configuration:', getConfig());

export async function getPool(): Promise<sql.ConnectionPool> {
  if (pool && pool.connected) return pool;

  const cfg = getConfig();
  pool = await sql.connect(cfg as any);
  return pool;
}

export type Param = { name: string; type: any; value: any };

export async function query<T = any>(queryText: string, params?: Param[]): Promise<T[]> {
  const p = await getPool();
  const request = p.request();

  if (params && params.length) {
    for (const param of params) {
      // caller may pass mssql types (e.g., sql.Int, sql.VarChar)
      request.input(param.name, param.type, param.value);
    }
  }

  const result = await request.query(queryText);
  return result.recordset as T[];
}

export async function close(): Promise<void> {
  if (pool) {
    try {
      await pool.close();
    } catch (e) {
      // ignore
    }
    pool = null;
  }
}
