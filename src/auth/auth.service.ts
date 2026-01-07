import { ConflictException, Injectable, UnauthorizedException, BadRequestException, Optional } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from './dto/create-user.dto';

type UserRecord = {
  id: string;
  email: string;
  nombre: string;
  contrasena: string;
  role?: string;
};

@Injectable()
export class AuthService {
  private users: Map<string, UserRecord> = new Map();

  constructor(@Optional() private readonly jwtService?: JwtService) {}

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

  async validateAndLogin(email: string, password: string) {
    const user = this.users.get(email);

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }

    if (user.contrasena !== password) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }

    const token = this.generateToken(user.id, user.role ?? 'estudiante');

    return {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role ?? 'estudiante',
      },
    };
  }

  async createDemoSession(role: string) {
    const allowed = ['estudiante', 'tutor'];
    if (!allowed.includes(role)) {
      throw new BadRequestException('Rol demo inválido.');
    }

    const demoEmail = `demo.${role}@example.local`;

    let user = this.users.get(demoEmail);
    if (!user) {
      const id = this.generateId();
      user = {
        id,
        email: demoEmail,
        nombre: `Demo ${role}`,
        contrasena: '',
        role,
      };
      this.users.set(demoEmail, user);
    }

    const token = this.generateToken(user.id, user.role);

    return {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }

  private generateToken(id: string, role?: string) {
    if (this.jwtService) {
      return this.jwtService.sign({ sub: id, role });
    }

    return `token-${id}-${Date.now()}`;
  }
}
