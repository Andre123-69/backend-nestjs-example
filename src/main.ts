import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar pipe global de validación DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuración de Swagger Documentation
  const config = new DocumentBuilder()
    .setTitle('Carwash API Documentation')
    .setDescription(
      'API REST interactiva para la gestión del sistema de Carwash, catálogo de servicios de lavado y agenda de citas.',
    )
    .setVersion('1.0.0')
    .addTag('Servicios de Carwash', 'Endpoints para administrar los paquetes y tipos de lavado disponible')
    .addTag('Citas y Reservas', 'Endpoints para gestionar las citas y estado de atención de vehículos')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`\n🚀 Servidor NestJS activo en: http://localhost:${port}`);
  console.log(`📚 Documentación Swagger en: http://localhost:${port}/api/docs\n`);
}
bootstrap();
