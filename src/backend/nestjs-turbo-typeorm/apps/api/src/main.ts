import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { APP_CONSTANTS, AppExceptionFilter, configureHttp } from '@repo/nestjs-common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configureHttp(app);
  app.useGlobalFilters(new AppExceptionFilter());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Example API')
    .setVersion('1.0')
    .build();
  SwaggerModule.setup(
    APP_CONSTANTS.SWAGGER_PATH,
    app,
    SwaggerModule.createDocument(app, swaggerConfig),
  );

  await app.listen(process.env.PORT ?? APP_CONSTANTS.DEFAULT_PORT);
}

void bootstrap();
