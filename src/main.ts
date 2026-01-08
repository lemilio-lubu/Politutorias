import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));

  // Swagger/OpenAPI Configuration
  const config = new DocumentBuilder()
    .setTitle('Politutorias API')
    .setDescription(
      'API para la plataforma de tutorías online de la comunidad EPN. ' +
      'Permite a tutores publicar ofertas académicas y a estudiantes buscar y contratar servicios de tutoría.'
    )
    .setVersion('1.0.0')
    .setContact(
      'Politutorias Support',
      'https://politutorias.epn.edu.ec',
      'support@politutorias.epn.edu.ec'
    )
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .addTag('auth', 'Autenticación y registro de usuarios')
    .addTag('ofertas', 'Gestión de ofertas académicas')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      displayOperationId: true,
      filter: true,
      showRequestHeaders: true,
    },
    customCss: '.swagger-ui .topbar { display: none }',
  });

  await app.listen(process.env.PORT ?? 3000);
  console.log(`🚀 Application is running on: http://localhost:${process.env.PORT ?? 3000}`);
  console.log(`📚 API Documentation available at: http://localhost:${process.env.PORT ?? 3000}/api/docs`);
}

bootstrap();

