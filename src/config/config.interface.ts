export interface ServerConfig {
  port: number;
  apiPrefix: string;
}

export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}

export interface JwtConfig {
  secret: string;
  expiresIn: string;
}

export interface AppConfig {
  environment: string;
  server: ServerConfig;
  db: DatabaseConfig;
  jwt: JwtConfig;
}
