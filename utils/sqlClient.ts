import { query, close } from './db';

export const runSql = async (sqlText: string, params?: Array<{ name: string; type: any; value: any }>) => {
  return query(sqlText, params);
};

export const closeSql = async () => {
  await close();
};
