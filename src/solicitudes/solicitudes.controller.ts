import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { SolicitudesService } from './solicitudes.service';

@Controller('solicitudes')
export class SolicitudesController {
  constructor(private readonly solicitudesService: SolicitudesService) {}

  @Post('registrar')
  registrarSolicitud(@Body() body: any) {
    return this.solicitudesService.registrarSolicitud(body);
  }

  @Get('en-evaluacion')
  listarSolicitudesEnEvaluacion() {
    return this.solicitudesService.listarSolicitudesEnEvaluacion();
  }

  @Post(':id/verificar-espacio')
  verificarDisponibilidadEspacio(@Param('id', ParseIntPipe) id: number) {
    return this.solicitudesService.verificarDisponibilidadEspacio(id);
  }

  @Post(':id/confirmar-publicacion')
  confirmarPublicacionEvento(@Param('id', ParseIntPipe) id: number) {
    return this.solicitudesService.confirmarPublicacionEvento(id);
  }
}
