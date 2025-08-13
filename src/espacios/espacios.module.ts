import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EspaciosService } from './espacios.service';
import { Espacio } from '../entities/espacio.entity';
import { Evento } from '../entities/evento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Espacio, Evento])],
  providers: [EspaciosService],
  exports: [EspaciosService]
})
export class EspaciosModule {}
