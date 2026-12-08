import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { GlobalLogger } from './common/logger/global-logger.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const globalLogger = app.get(GlobalLogger);
  app.useLogger(globalLogger);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('app.port', 3000);

  app.setGlobalPrefix(configService.get<string>('app.globalPrefix', 'api'));
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Configuración CORS para permitir acceso desde el frontend
  app.enableCors({
    origin: 'http://localhost:5173', // El puerto de tu Vite
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  await app.listen(port);
  Logger.log(`Servidor escuchando en http://localhost:${port}`, 'Bootstrap');
}

bootstrap().catch((error) => {
  Logger.error('Error al iniciar la aplicación', error);
  process.exit(1);
});
