import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Espacio } from '../entities/espacio.entity';

@Injectable()
export class EspaciosService {
  constructor(@InjectRepository(Espacio) private espacioRepo: Repository<Espacio>) {}

  async findById(id: number) {
    const e = await this.espacioRepo.findOne({ where: { id } });
    if (!e) throw new NotFoundException('Espacio no encontrado');
    return e;
  }
}
