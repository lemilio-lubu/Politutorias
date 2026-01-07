import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';

describe('AuthController (TDD) - register', () => {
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

  it('should return 201 and created user payload on successful registration', async () => {
    const dto: CreateUserDto = {
      nombreCompleto: 'Juan Pérez',
      correoElectronico: 'juan.perez@universidad.edu.ec',
      contrasena: 'ContrasenaSegura123',
    } as CreateUserDto;

    const res = await controller.register(dto);

    expect(res).toBeDefined();
    expect(res).toHaveProperty('message', 'Usuario registrado exitosamente');
    expect(res.user).toHaveProperty('email', dto.correoElectronico);
  });
});
