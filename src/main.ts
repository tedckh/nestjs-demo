import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from './config/config.interface';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get<ConfigService<AppConfig, true>>(ConfigService);

  const port = configService.get('server.port', { infer: true });
  const apiPrefix = configService.get('server.apiPrefix', { infer: true });

  app.setGlobalPrefix(apiPrefix);

  await app.listen(port);
  console.log(
    `🚀 Application is running on: http://localhost:${port}/${apiPrefix}`,
  );
}

bootstrap().catch((err) => {
  console.error('Application failed to start', err);
  process.exit(1);
});
