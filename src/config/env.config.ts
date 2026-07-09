import * as dotenv from 'dotenv';
import { AppConfig } from './config.interface';
import { join } from 'path';
import { existsSync, readFileSync } from 'fs';

export default (): AppConfig => {
  const env = process.env.NODE_ENV || 'development';

  let localEnvConfig: Record<string, string> = {};
  if (env === 'development') {
    const localEnvPath = join(process.cwd(), '.env.local');
    if (existsSync(localEnvPath)) {
      localEnvConfig = dotenv.parse(readFileSync(localEnvPath));
    }
  }

  const getEnv = (key: string, defaultValue = ''): string => {
    if (localEnvConfig[key] !== undefined) return localEnvConfig[key];
    if (process.env[key] !== undefined) return process.env[key];
    return defaultValue;
  };

  return {
    environment: env,
    server: {
      port: parseInt(getEnv('PORT', '3000'), 10),
      apiPrefix: getEnv('API_PREFIX', 'api/v1'),
    },
    db: {
      host: getEnv('DB_HOST', 'localhost'),
      port: parseInt(getEnv('DB_PORT', '5432'), 10),
      username: getEnv('DB_USER', 'postgres'),
      password: getEnv('DB_PASSWORD', ''),
      database: getEnv('DB_NAME', 'my_nestjs_db'),
    },
    jwt: {
      secret: getEnv('JWT_SECRET', 'local_secret_key'),
      expiresIn: env === 'development' ? '1d' : '7d',
    },
  };
};
