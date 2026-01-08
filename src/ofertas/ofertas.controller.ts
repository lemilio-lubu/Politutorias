import { Body, Controller, Post, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiCreatedResponse, ApiBadRequestResponse, ApiInternalServerErrorResponse } from '@nestjs/swagger';
import { OfertasService } from './ofertas.service';
import { CreateOfertaDto } from './dto/create-oferta.dto';
import { Oferta } from './entities/oferta.entity';

@ApiTags('ofertas')
@Controller('api/ofertas')
export class OfertasController {
  constructor(private readonly ofertasService: OfertasService) {}

  @Post()
  @HttpCode(201)
  @ApiOperation({
    summary: 'Crear y publicar una nueva oferta de tutoría',
    description: 'Permite a un tutor crear y publicar una oferta especificando materia, descripción, precio y duración de sesión'
  })
  @ApiCreatedResponse({
    description: 'Oferta creada exitosamente',
    type: Oferta,
    example: {
      id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
      materiaPrincipal: 'Cálculo Avanzado',
      descripcion: 'Clases especializadas en ecuaciones diferenciales con ejemplos prácticos',
      precioPorHora: 25,
      duracionSesion: '1 hora',
      temas: [
        {
          id: 'f5e4d3c2-b1a0-9876-5432-10fedcba9876',
          nombre: 'Ecuaciones Diferenciales'
        }
      ],
      tutorId: 'tutor-uuid-12345',
      createdAt: '2023-10-27T10:30:00.000Z',
      updatedAt: '2023-10-27T10:30:00.000Z'
    }
  })
  @ApiBadRequestResponse({
    description: 'Validación fallida (campos obligatorios vacíos, precio inválido, descripción muy larga)',
    example: { statusCode: 400, message: ['El Precio por Hora debe ser un valor numérico positivo.'], error: 'Bad Request' }
  })
  @ApiInternalServerErrorResponse({ description: 'Error interno del servidor' })
  async create(@Body() createOfertaDto: CreateOfertaDto) {
    const tutorId = 'tutor-test';
    return this.ofertasService.create(createOfertaDto, tutorId);
  }
}
