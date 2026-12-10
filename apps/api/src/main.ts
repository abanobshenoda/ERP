import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { configureApp } from './app.setup';

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  const { port } = configureApp(app);

  await app.listen(port);
  logger.log(`BME ERP API is running on: http://localhost:${port}/api/v1`);
  logger.log(`Swagger UI: http://localhost:${port}/docs`);
}

void bootstrap();
