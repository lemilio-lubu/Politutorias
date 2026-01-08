import { ApiProperty } from '@nestjs/swagger';

export class UserResponse {
  @ApiProperty({ description: 'ID único del usuario', example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef' })
  id: string;

  @ApiProperty({ description: 'Correo electrónico', example: 'juan.perez@universidad.edu.ec' })
  email: string;

  @ApiProperty({ description: 'Nombre completo', example: 'Juan Pérez' })
  nombre: string;

  @ApiProperty({ description: 'Rol del usuario', example: 'estudiante' })
  role?: string;
}

export class RegisterSuccessResponse {
  @ApiProperty({ example: 'Usuario registrado exitosamente' })
  message: string;

  @ApiProperty({ type: UserResponse })
  user: UserResponse;
}
