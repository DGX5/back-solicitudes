import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Solicitud } from './solicitud.entity';
import { QuerySolicitudesDto} from './dto/query-solicitudes.dto';

@Injectable()
export class SolicitudesService implements OnModuleInit {
  constructor(
    @InjectRepository(Solicitud)
    private readonly repo: Repository<Solicitud>,
  ) {}

  // Seed mínimo al iniciar
  async onModuleInit() {
    const count = await this.repo.count();
    if (count === 0) {
      await this.repo.save([
        { id: '#D3M4', nombre: 'Solicitud de Evento 1', estado: 'ACEPTADA', aforo: 120, asistentesEsperados: 100, lugar: 'Auditorio' },
        { id: '#3CS4', nombre: 'Solicitud de Evento 2', estado: 'RECHAZADA', aforo: 90, asistentesEsperados: 70, lugar: 'Sala 2' },
        { id: '#X5T4', nombre: 'Solicitud de Evento 3', estado: 'RECHAZADA', aforo: 60, asistentesEsperados: 50, lugar: 'Cancha' },
        { id: '#D66D', nombre: 'Solicitud de Evento 4', estado: 'ACEPTADA', aforo: 150, asistentesEsperados: 140, lugar: 'Gimnasio' },
        { id: '#31X4', nombre: 'Solicitud de Evento 5', estado: 'EVALUACION', aforo: 110, asistentesEsperados: 100, lugar: 'Gimnasio' },
        { id: '#86HV', nombre: 'Solicitud de Evento 6', estado: 'EVALUACION', aforo: 200, asistentesEsperados: 180, lugar: 'Patio' },
      ]);
    }
  }

  async findAll(qp: QuerySolicitudesDto) {
    const { status, q, page, limit, sort } = qp;

    // sorting
    const [sortField, sortDirRaw] = (sort || 'fechaCreacion,DESC').split(',');
    const order = { [sortField]: (sortDirRaw || 'DESC').toUpperCase() as 'ASC' | 'DESC' };

    // where
    const where: any = {};
    if (status) where.estado = status;
    if (q) {
      // búsqueda por id o nombre (LIKE)
      where['$or'] = undefined; // no lo usa TypeORM; hacemos manual:
    }

    const qb = this.repo.createQueryBuilder('s').orderBy(`s.${sortField}`, order[sortField]);

    if (status) qb.andWhere('s.estado = :status', { status });
    if (q) qb.andWhere('(LOWER(s.id) LIKE :q OR LOWER(s.nombre) LIKE :q)', { q: `%${q.toLowerCase()}%` });

    qb.skip((page - 1) * limit).take(limit);

    const [items, total] = await qb.getManyAndCount();

    return { items, page, limit, total };
  }
}
