import { Controller, Get, Query } from '@nestjs/common';
import { SolicitudesService } from './solicitudes.service';
import { QuerySolicitudesDto } from './dto/query-solicitudes.dto';

@Controller('solicitudes')
export class SolicitudesController {
  constructor(private readonly service: SolicitudesService) {}

  @Get()
  async listar(@Query() query: QuerySolicitudesDto) {
    return this.service.findAll(query);
  }
}
