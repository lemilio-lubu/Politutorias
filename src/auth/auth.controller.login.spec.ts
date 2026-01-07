import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController (TDD) - login endpoints', () => {
  let controller: AuthController;
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [AuthService],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  it('login should return access_token and user', async () => {
    await service.register({ nombreCompleto: 'Ctrl User', correoElectronico: 'ctrl@u.edu', contrasena: 'Password123' } as any);

    const res = await controller.login({ email: 'ctrl@u.edu', password: 'Password123' } as any);

    expect(res).toBeDefined();
    expect(res).toHaveProperty('access_token');
    expect(res.user).toHaveProperty('email', 'ctrl@u.edu');
  });

  it('demoLogin should return demo user for tutor role', async () => {
    const res = await controller.demoLogin({ role: 'tutor' } as any);
    expect(res).toBeDefined();
    expect(res.user.role).toBe('tutor');
  });
});
