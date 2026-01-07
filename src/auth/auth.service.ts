import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

type UserRecord = {
  id: string;
  email: string;
  nombre: string;
  contrasena: string;
};

@Injectable()
export class AuthService {
  private users: Map<string, UserRecord> = new Map();

  async register(createUserDto: CreateUserDto) {
    const { correoElectronico, nombreCompleto, contrasena } = createUserDto as any;

    if (this.users.has(correoElectronico)) {
      throw new ConflictException('El correo electrónico ya está registrado.');
    }

    const id = this.generateId();

    const user: UserRecord = {
      id,
      email: correoElectronico,
      nombre: nombreCompleto,
      contrasena,
    };

    this.users.set(correoElectronico, user);

    return {
      message: 'Usuario registrado exitosamente',
      user: {
        id: user.id,
        email: user.email,
        nombre: user.nombre,
      },
    };
  }

  private generateId(): string {
    return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  }
}
