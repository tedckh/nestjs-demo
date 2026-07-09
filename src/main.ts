import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  const port = configService.get<number>('server.port', 3000);
  const apiPrefix = configService.get<string>('server.apiPrefix', 'api/v1');

  app.setGlobalPrefix(apiPrefix);
  await app.listen(port);
  console.log(`🚀 YAML App running on: http://localhost:${port}/${apiPrefix}`);
}
bootstrap().catch((err) => {
  console.error('Application failed to start', err);
  process.exit(1);
});
