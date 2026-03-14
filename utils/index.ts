import * as dotenv from 'dotenv';

const requireEnv = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

export const loadEnv = () => {
  dotenv.config({ path: `./.env.${process.env.ENV || 'dev'}` });

  return {
    BASE_URL_API: requireEnv('BASE_URL_API'),
    BASE_URL_WEB: requireEnv('BASE_URL_WEB'),
    DB_HOST: requireEnv('DB_HOST'),
    DB_USER: requireEnv('DB_USER'),
    DB_PASSWORD: requireEnv('DB_PASSWORD'),
    DB_DATABASE: requireEnv('DB_DATABASE'),
    DB_PORT: requireEnv('DB_PORT') ? parseInt(requireEnv('DB_PORT')) : undefined
  };
};
