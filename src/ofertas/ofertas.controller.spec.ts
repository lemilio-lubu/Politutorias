import { Test, TestingModule } from '@nestjs/testing';
import { OfertasController } from './ofertas.controller';
import { OfertasService } from './ofertas.service';

describe('OfertasController (TDD) - create', () => {
  let controller: OfertasController;
  let service: OfertasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OfertasController],
      providers: [OfertasService],
    }).compile();

    controller = module.get<OfertasController>(OfertasController);
    service = module.get<OfertasService>(OfertasService);
  });

  it('should create oferta and return entity', async () => {
    const dto = {
      materiaPrincipal: 'Cálculo Avanzado',
      temasEspecificos: ['Ecuaciones Diferenciales'],
      descripcion: 'Descripción válida con más de veinte caracteres.',
      precioPorHora: 25,
      duracionSesion: '1 hora',
    } as any;

    const res = await controller.create(dto);

    expect(res).toBeDefined();
    expect(res).toHaveProperty('id');
    expect(res).toHaveProperty('tutorId', 'tutor-test');
  });
});
