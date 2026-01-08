import { OfertasService } from './ofertas.service';
import { BadRequestException } from '@nestjs/common';

describe('OfertasService (TDD) - create', () => {
  let service: OfertasService;

  beforeEach(() => {
    service = new OfertasService();
  });

  it('should create an oferta with valid data', async () => {
    const dto = {
      materiaPrincipal: 'Cálculo Avanzado',
      temasEspecificos: ['Ecuaciones Diferenciales'],
      descripcion: 'Descripción válida con más de veinte caracteres.',
      precioPorHora: 25,
      duracionSesion: '1 hora',
    } as any;

    const res = await service.create(dto, 'tutor-uuid-123');

    expect(res).toBeDefined();
    expect(res).toHaveProperty('id');
    expect(res).toHaveProperty('materiaPrincipal', dto.materiaPrincipal);
    expect(res).toHaveProperty('tutorId', 'tutor-uuid-123');
  });

  it('should reject negative price', async () => {
    const dto = {
      materiaPrincipal: 'Matemáticas',
      descripcion: 'Descripción válida con más de veinte caracteres.',
      precioPorHora: -5,
      duracionSesion: '1 hora',
    } as any;

    await expect(service.create(dto, 'tutor-1')).rejects.toThrow(BadRequestException);
  });

  it('should reject description longer than 500 chars', async () => {
    const longDesc = 'x'.repeat(501);
    const dto = {
      materiaPrincipal: 'Física',
      descripcion: longDesc,
      precioPorHora: 10,
      duracionSesion: '1 hora',
    } as any;

    await expect(service.create(dto, 'tutor-1')).rejects.toThrow(BadRequestException);
  });
});
