import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { EventosService } from './eventos.service';

@Controller('eventos')
export class EventosController {
  constructor(private eventosService: EventosService) {}

  @Get('publicados')
  listarEventosPublicados() {
    return this.eventosService.listarEventosPublicados();
  }

  @Get(':id')
  buscarEventoPorId(@Param('id', ParseIntPipe) id: number) {
    return this.eventosService.buscarEventoPorId(id);
  }
}
