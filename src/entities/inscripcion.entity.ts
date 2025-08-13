import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Evento } from './evento.entity';

@Entity('Inscripcion')
export class Inscripcion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombreCompleto: string;

  @Column()
  rut: string;

  @Column()
  correo: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fechaInscripcion: Date;

  @ManyToOne(() => Evento, evento => evento.inscripciones)
  evento: Evento;

  @Column()
  eventoId: number;
}
