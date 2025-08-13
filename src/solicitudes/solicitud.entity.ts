import { Column, Entity, PrimaryGeneratedColumn, Index } from 'typeorm';

export enum Estado {
  ACEPTADA = 'ACEPTADA',
  EN_EVALUACION = 'EN_EVALUACION', 
  RECHAZADA = 'RECHAZADA',
}

@Entity('solicitud') 
export class Solicitud {
  @PrimaryGeneratedColumn('uuid')
  uuid!: string;


  @Column({ type: 'varchar', length: 32, unique: true })
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  nombre!: string;


  @Column({ type: 'text', nullable: true })
  descripcion?: string;


  @Column({ type: 'text', nullable: true })
  razon?: string;


  @Index('idx_solicitud_estado')
  @Column({ type: 'enum', enum: Estado, default: Estado.EN_EVALUACION })
  estado!: Estado;


  @Column({ name: 'aforoLugar', type: 'int', default: 0 })
  aforoLugar!: number;


  @Column({ type: 'int', default: 0 })
  asistentesEsperados!: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  lugar?: string;


  @Column({ type: 'datetime', nullable: true })
  fechaInicio?: Date;

  @Column({ type: 'datetime', nullable: true })
  fechaFin?: Date;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fechaCreacion!: Date;
}
