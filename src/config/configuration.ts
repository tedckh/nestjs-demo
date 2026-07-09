import { readFileSync, existsSync } from 'fs';
import * as yaml from 'js-yaml';
import { join } from 'path';
import * as dotenv from 'dotenv';

export default () => {
  const env = process.env.NODE_ENV || 'development';

  let localEnvConfig: Record<string, string> = {};
  if (env === 'development') {
    const localEnvPath = join(process.cwd(), '.env.local');
    if (existsSync(localEnvPath)) {
      localEnvConfig = dotenv.parse(readFileSync(localEnvPath));
    }
  }

  const yamlPath = join(__dirname, `${env}.yaml`);
  try {
    let fileContents = readFileSync(yamlPath, 'utf8');

    fileContents = fileContents.replace(
      /\${(\w+)(?::-([^}]+))?}/g,
      (_, envVar: string, defaultValue: string | undefined) => {
        if (localEnvConfig[envVar] !== undefined) return localEnvConfig[envVar];
        if (process.env[envVar] !== undefined) return process.env[envVar];
        return defaultValue || '';
      },
    );

    return yaml.load(fileContents) as Record<string, any>;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    throw new Error(`無法載入設定檔: ${yamlPath}. 錯誤: ${errorMessage}`);
  }
};
