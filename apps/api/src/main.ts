import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, OpenAPIObject } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));

  const config = app.get(ConfigService);
  const port = config.get<number>('PORT') || 4000;

  const configSwagger = new DocumentBuilder()
    .setTitle('BME ERP API')
    .setDescription('The BME ERP API description')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document: OpenAPIObject = OpenAPIObject.createFromConfig(configSwagger);
  app.enableCors();

  app.listen(port, () => {
    console.log(`BME ERP API is running on: http://localhost:${port}`);
    console.log(`Swagger UI: http://localhost:${port}/docs`);
  });
}

bootstrap();