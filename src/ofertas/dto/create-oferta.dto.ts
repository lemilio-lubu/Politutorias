import { IsString, IsNotEmpty, IsNumber, IsPositive, MinLength, MaxLength, IsArray, ArrayUnique, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOfertaDto {
  @ApiProperty({ example: 'Cálculo Avanzado' })
  @IsString({ message: 'La Materia Principal debe ser una cadena de texto.' })
  @IsNotEmpty({ message: 'La Materia Principal es un campo obligatorio.' })
  materiaPrincipal: string;

  @ApiPropertyOptional({ example: ['Ecuaciones Diferenciales'] })
  @IsArray({ message: 'Los Temas Específicos deben ser una lista.' })
  @IsString({ each: true, message: 'Cada Tema Específico debe ser una cadena de texto.' })
  @ArrayUnique({ message: 'Los Temas Específicos no pueden tener duplicados.' })
  @IsOptional()
  temasEspecificos?: string[];

  @ApiProperty({ example: 'Descripción extensa de la oferta...' })
  @IsString({ message: 'La Descripción de la Oferta debe ser una cadena de texto.' })
  @IsNotEmpty({ message: 'La Descripción de la Oferta es un campo obligatorio.' })
  @MinLength(20, { message: 'La Descripción de la Oferta debe tener al menos 20 caracteres.' })
  @MaxLength(500, { message: 'La Descripción de la Oferta no puede exceder los 500 caracteres.' })
  descripcion: string;

  @ApiProperty({ example: 25 })
  @IsNumber({}, { message: 'El Precio por Hora debe ser un valor numérico.' })
  @IsPositive({ message: 'El Precio por Hora debe ser un valor numérico positivo.' })
  @IsNotEmpty({ message: 'El Precio por Hora es un campo obligatorio.' })
  precioPorHora: number;

  @ApiProperty({ example: '1 hora' })
  @IsString({ message: 'La Duración de Sesión debe ser una cadena de texto.' })
  @IsNotEmpty({ message: 'La Duración de Sesión es un campo obligatorio.' })
  duracionSesion: string;
}
