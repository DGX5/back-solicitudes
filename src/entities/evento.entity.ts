import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, OneToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Espacio } from './espacio.entity';
import { SolicitudEvento } from './solicitud-evento.entity';
import { Inscripcion } from './inscripcion.entity';

@Entity('Evento')
export class Evento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column('text')
  descripcion: string;

  @Column()
  aforo: number;

  @ManyToOne(() => Espacio, espacio => espacio.eventos)
  @JoinColumn({ name: 'lugarId' })
  lugar: Espacio;

  @Column()
  lugarId: number;

  @Column('datetime')
  fechaInicio: Date;

  @Column('datetime')
  fechaFin: Date;

  @Column({ default: false })
  publicado: boolean;

  @Column({ unique: true })
  solicitudId: number;

  @OneToOne(() => SolicitudEvento, s => s.evento)
  @JoinColumn({ name: 'solicitudId' })
  solicitud: SolicitudEvento;

  @Column({ type: 'datetime', nullable: true })
  periodoInscripcionStart: Date;

  @Column({ type: 'datetime', nullable: true })
  periodoInscripcionEnd: Date;

  @CreateDateColumn({ name: 'createdAt' })
  createdAt: Date;

  @OneToMany(() => Inscripcion, i => i.evento)
  inscripciones: Inscripcion[];
}
