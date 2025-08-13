import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SolicitudesService } from './solicitudes.service';
import { SolicitudesController } from './solicitudes.controller';
import { SolicitudEvento } from '../entities/solicitud-evento.entity';
import { Evento } from '../entities/evento.entity';
import { Espacio } from '../entities/espacio.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SolicitudEvento, Evento, Espacio])],
  controllers: [SolicitudesController],
  providers: [SolicitudesService],
})
export class SolicitudesModule {}
