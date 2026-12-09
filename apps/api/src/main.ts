import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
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

  const document = SwaggerModule.createDocument(app, configSwagger);
  SwaggerModule.setup('docs', app, document);

  app.enableCors();

  await app.listen(port, () => {
    console.log(`BME ERP API is running on: http://localhost:${port}`);
    console.log(`Swagger UI: http://localhost:${port}/docs`);
  });
}

void bootstrap();
