import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { Tema } from './tema.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('ofertas')
export class Oferta {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ length: 255 })
  materiaPrincipal: string;

  @ApiProperty()
  @Column({ type: 'text' })
  descripcion: string;

  @ApiProperty()
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precioPorHora: number;

  @ApiProperty()
  @Column({ length: 50 })
  duracionSesion: string;

  @ApiProperty({ type: () => [Tema] })
  @ManyToMany(() => Tema, { cascade: true })
  @JoinTable()
  temas: Tema[];

  @ApiProperty()
  @Column()
  tutorId: string;

  @ApiProperty()
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @ApiProperty()
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}
