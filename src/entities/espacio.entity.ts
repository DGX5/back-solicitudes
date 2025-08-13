import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn } from 'typeorm';
import { Evento } from './evento.entity';

@Entity('Espacio')
export class Espacio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  ubicacion: string;

  @Column()
  aforo: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => Evento, e => e.lugar)
  eventos: Evento[];
}
