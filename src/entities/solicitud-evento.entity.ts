import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Espacio } from './espacio.entity';
import { Usuario } from './usuario.entity';
import { Evento } from './evento.entity';

@Entity('SolicitudEvento')
export class SolicitudEvento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombreEvento: string;

  @Column('text')
  descripcion: string;

  @Column()
  cantidadAsistentes: number;

  @ManyToOne(() => Espacio, espacio => espacio.id)
  @JoinColumn({ name: 'lugarId' })
  lugar: Espacio;

  @Column()
  lugarId: number;

  @Column('datetime')
  fechaInicio: Date;

  @Column('datetime')
  fechaFin: Date;

  @Column({
    type: 'enum',
    enum: ['EN_EVALUACION','ACEPTADA','RECHAZADA'],
    default: 'EN_EVALUACION'
  })
  estado: 'EN_EVALUACION'|'ACEPTADA'|'RECHAZADA';

  @ManyToOne(() => Usuario, usuario => usuario.solicitudes, { nullable: true })
  @JoinColumn({ name: 'solicitanteId' })
  solicitante: Usuario;

  @Column({ nullable: true })
  solicitanteId: number;

  @OneToOne(() => Evento, evento => evento.solicitud, { nullable: true })
  evento: Evento;

  @CreateDateColumn({ name: 'createdAt' })
  createdAt: Date;
}
