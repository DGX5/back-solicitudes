import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type Estado = 'ACEPTADA' | 'EVALUACION' | 'RECHAZADA';

@Entity()
export class Solicitud {
  @PrimaryGeneratedColumn('uuid')
  uuid!: string;

  @Column({ unique: true })
  id!: string; // ej. #D3M4

  @Column()
  nombre!: string; // "Solicitud de Evento 1"

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @Column({ type: 'varchar' })
  estado!: Estado;

  @Column({ type: 'int', default: 0 })
  aforo!: number;

  @Column({ type: 'int', default: 0 })
  asistentesEsperados!: number;

  @Column({ type: 'varchar', nullable: true })
  lugar?: string;

  @Column({ type: 'datetime', nullable: true })
  fechaInicio?: Date;

  @Column({ type: 'datetime', nullable: true })
  fechaFin?: Date;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fechaCreacion!: Date;
}
