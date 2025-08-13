import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Solicitud } from './solicitud.entity';

@Injectable()
export class SolicitudesService {
  constructor(
    @InjectRepository(Solicitud)
    private readonly repo: Repository<Solicitud>,
  ) {}

 
  async ObtenerTodos(): Promise<Solicitud[]> {
    return this.repo.find(); 
}
}