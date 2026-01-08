import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { OfertasController } from './ofertas/ofertas.controller';
import { OfertasService } from './ofertas/ofertas.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'default-secret-key',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AppController, AuthController, OfertasController],
  providers: [AppService, AuthService, OfertasService],
})
export class AppModule {}
