import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ConflictException } from '@nestjs/common';

describe('AuthService (TDD) - register', () => {
  let service: AuthService;

  beforeEach(() => {
    service = new AuthService();
  });

  it('should register a new user with valid data', async () => {
    const dto: CreateUserDto = {
      nombreCompleto: 'Juan Pérez',
      correoElectronico: 'juan.perez@universidad.edu.ec',
      contrasena: 'ContrasenaSegura123',
    } as CreateUserDto;

    const res = await service.register(dto);

    expect(res).toBeDefined();
    expect(res).toHaveProperty('message', 'Usuario registrado exitosamente');
    expect(res.user).toHaveProperty('id');
    expect(res.user).toHaveProperty('email', dto.correoElectronico);
    expect(res.user).toHaveProperty('nombre', dto.nombreCompleto);
  });

  it('should not allow registering the same email twice (Conflict)', async () => {
    const dto: CreateUserDto = {
      nombreCompleto: 'Juan Pérez',
      correoElectronico: 'juan.perez@universidad.edu.ec',
      contrasena: 'ContrasenaSegura123',
    } as CreateUserDto;

    await service.register(dto);

    await expect(service.register(dto)).rejects.toThrow(ConflictException);
  });
});
