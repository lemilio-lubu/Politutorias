import { IsNotEmpty, IsString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class DemoLoginRequestDto {
  @ApiProperty({ description: "'estudiante' o 'tutor'", example: 'estudiante' })
  @IsString({ message: 'El rol debe ser una cadena de texto.' })
  @IsNotEmpty({ message: 'El rol no puede estar vacío.' })
  @IsIn(['estudiante', 'tutor'], { message: 'El rol debe ser "estudiante" o "tutor".' })
  role: string;
}
