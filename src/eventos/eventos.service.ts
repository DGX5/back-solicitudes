import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Evento } from '../entities/evento.entity';

@Injectable()
export class EventosService {
  constructor(@InjectRepository(Evento) private eventoRepo: Repository<Evento>) {}

  // listarEventosPublicados()
  async listarEventosPublicados() {
    return this.eventoRepo.find({ where: { publicado: true }, relations: ['lugar'] });
  }

  // buscarEventoPorId()
  async buscarEventoPorId(id: number) {
    return this.eventoRepo.findOne({ where: { id }, relations: ['lugar'] });
  }
}

