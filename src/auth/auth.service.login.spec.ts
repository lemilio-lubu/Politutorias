import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import * as jwt from 'jsonwebtoken';

describe('AuthService (TDD) - validateAndLogin & createDemoSession (JWT)', () => {
  let service: AuthService;

  beforeEach(async () => {
    process.env.JWT_SECRET = process.env.JWT_SECRET ?? 'test_jwt_secret';

    const module: TestingModule = await Test.createTestingModule({
      imports: [JwtModule.register({ secret: process.env.JWT_SECRET, signOptions: { expiresIn: '1h' } })],
      providers: [AuthService],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should authenticate a registered user with correct credentials and return a valid JWT', async () => {
    await service.register({ nombreCompleto: 'User One', correoElectronico: 'user1@u.edu', contrasena: 'Password123' } as any);

    const res = await service.validateAndLogin('user1@u.edu', 'Password123');

    expect(res).toBeDefined();
    expect(typeof res.access_token).toBe('string');

    const payload: any = jwt.verify(res.access_token, process.env.JWT_SECRET as string);
    expect(payload).toHaveProperty('sub');
    expect(payload).toHaveProperty('role');
    expect(res.user).toHaveProperty('email', 'user1@u.edu');
  });

  it('should throw UnauthorizedException for invalid credentials', async () => {
    await service.register({ nombreCompleto: 'User Two', correoElectronico: 'user2@u.edu', contrasena: 'Password123' } as any);

    await expect(service.validateAndLogin('user2@u.edu', 'wrongpass')).rejects.toThrow(UnauthorizedException);
  });

  it('should create a demo session for role estudiante with a signed JWT', async () => {
    const res = await service.createDemoSession('estudiante');
    expect(res).toBeDefined();
    const payload: any = jwt.verify(res.access_token, process.env.JWT_SECRET as string);
    expect(payload.role).toBe('estudiante');
    expect(res.user.role).toBe('estudiante');
  });

  it('should reject invalid demo role', async () => {
    await expect(service.createDemoSession('invalid' as any)).rejects.toThrow(BadRequestException);
  });
});
