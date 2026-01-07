import { ApiProperty } from '@nestjs/swagger';

export class RegisterSuccessResponse {
  @ApiProperty({ example: 'Usuario registrado exitosamente' })
  message: string;

  @ApiProperty({
    description: 'Datos básicos del usuario creado',
    example: {
      id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
      email: 'juan.perez@universidad.edu.ec',
      nombre: 'Juan Pérez',
    },
  })
  user: {
    id: string;
    email: string;
    nombre: string;
  };
}
