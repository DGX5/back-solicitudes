import { Controller, Get } from '@nestjs/common';
import { SolicitudesService } from './solicitudes.service';

@Controller('solicitudes')
export class SolicitudesController {
  constructor(private readonly service: SolicitudesService) {}

  @Get()
  async listar() {
    return this.service.ObtenerTodos(); // nombre idéntico al diagrama
  }
}
