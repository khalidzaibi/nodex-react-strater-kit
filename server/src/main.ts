import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ValidationExceptionFilter } from './common/filters/validation-exception.filter';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const origin = config.get<string>('FRONTEND_ORIGIN') ?? '*';
  app.enableCors({ origin, credentials: true });

  // Global validation pipe with custom error response
  app.useGlobalFilters(new ValidationExceptionFilter());

  // app.useGlobalPipes(
  //   new ValidationPipe({
  //     exceptionFactory: (errors) => {
  //       const messages = errors.flatMap(err => Object.values(err.constraints ?? {}));
  //       return new BadRequestException({
  //         messages: messages,        // full array of errors
  //         message: messages[0],  // first error only
  //       });
  //     },
  //   }),
  // );


  const port = config.get<number>('PORT') ?? 3000;
  await app.listen(port);
  console.log(`API running on http://localhost:${port}/api`);
}
bootstrap();
