import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventosService } from './eventos.service';
import { EventosController } from './eventos.controller';
import { Evento } from '../entities/evento.entity';
import { Espacio } from '../entities/espacio.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Evento, Espacio])],
  providers: [EventosService],
  controllers: [EventosController]
})
export class EventosModule {}
