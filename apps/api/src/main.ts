import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT', 8080);
  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: false },

      exceptionFactory: (errors) => {
        return new BadRequestException({
          statusCode: 400,
          success: false,
          error: 'Bad Request',
          message: 'Request validation failed',
          details: errors.flatMap((err) =>
            Object.entries(err.constraints ?? {}).map(([type, message]) => ({
              field: err.property,
              type,
              message,
            })),
          ),
        });
      },
    }),
  );

  app.enableShutdownHooks();
  await app.listen(port, () => {
    console.log(`Application running at http://localhost:${port}/api/v1`);
  });
}
await bootstrap();
