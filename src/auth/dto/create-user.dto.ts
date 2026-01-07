import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ description: 'Nombre completo del usuario', example: 'Juan Pérez' })
  @IsString({ message: 'El nombre completo debe ser una cadena de texto.' })
  @IsNotEmpty({ message: 'El nombre completo no puede estar vacío.' })
  nombreCompleto: string;

  @ApiProperty({ description: 'Correo electrónico del usuario', example: 'juan.perez@universidad.edu.ec' })
  @IsEmail({}, { message: 'El correo electrónico debe ser una dirección de email válida.' })
  @IsNotEmpty({ message: 'El correo electrónico no puede estar vacío.' })
  correoElectronico: string;

  @ApiProperty({ description: 'Contraseña del usuario (mínimo 8 caracteres)', example: 'ContrasenaSegura123' })
  @IsString({ message: 'La contraseña debe ser una cadena de texto.' })
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres.' })
  @IsNotEmpty({ message: 'La contraseña no puede estar vacío.' })
  contrasena: string;
}
