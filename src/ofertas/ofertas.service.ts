import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateOfertaDto } from './dto/create-oferta.dto';
import { Oferta } from './entities/oferta.entity';
import { Tema } from './entities/tema.entity';

@Injectable()
export class OfertasService {
  private ofertas: Map<string, Oferta> = new Map();

  async create(dto: CreateOfertaDto, tutorId: string): Promise<Partial<Oferta>> {
    // Business validations
    if (dto.precioPorHora <= 0) {
      throw new BadRequestException('El Precio por Hora debe ser un valor numérico positivo.');
    }

    if (dto.descripcion && dto.descripcion.length > 500) {
      throw new BadRequestException('La Descripción de la Oferta no puede exceder los 500 caracteres.');
    }

    const id = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;

    const temas: Tema[] = (dto.temasEspecificos || []).map((t, i) => ({ id: `${id}-tema-${i}`, nombre: t } as Tema));

    const oferta: Partial<Oferta> = {
      id,
      materiaPrincipal: dto.materiaPrincipal,
      descripcion: dto.descripcion,
      precioPorHora: dto.precioPorHora,
      duracionSesion: dto.duracionSesion,
      temas,
      tutorId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.ofertas.set(id, oferta as Oferta);

    return oferta;
  }
}
