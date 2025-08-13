import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn } from 'typeorm';
import { SolicitudEvento } from './solicitud-evento.entity';
import { Inscripcion } from './inscripcion.entity';

@Entity('Usuario')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ unique: true })
  correo: string;

  @Column()
  rol: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => SolicitudEvento, s => s.solicitante)
  solicitudes: SolicitudEvento[];

  @OneToMany(() => Inscripcion, i => i)
  inscripciones: Inscripcion[];
}
