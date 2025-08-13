import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SolicitudEvento } from '../entities/solicitud-evento.entity';
import { Evento } from '../entities/evento.entity';
import { Espacio } from '../entities/espacio.entity';

@Injectable()
export class SolicitudesService {
  constructor(
    @InjectRepository(SolicitudEvento) private solicitudRepo: Repository<SolicitudEvento>,
    @InjectRepository(Evento) private eventoRepo: Repository<Evento>,
    @InjectRepository(Espacio) private espacioRepo: Repository<Espacio>
  ) {}

  // registrarSolicitud()
  async registrarSolicitud(data: Partial<SolicitudEvento>) {
    const s = this.solicitudRepo.create(data);
    return this.solicitudRepo.save(s);
  }

  // listarSolicitudesEnEvaluacion()
  async listarSolicitudesEnEvaluacion() {
    return this.solicitudRepo.find({ where: { estado: 'EN_EVALUACION' }, relations: ['lugar'] });
  }

  private async buscarPorId(id: number) {
    const s = await this.solicitudRepo.findOne({ where: { id }, relations: ['lugar'] });
    if (!s) throw new NotFoundException('Solicitud no encontrada');
    return s;
  }

  // verificarDisponibilidadEspacio()
  async verificarDisponibilidadEspacio(solicitudId: number) {
    const solicitud = await this.buscarPorId(solicitudId);
    const lugar = solicitud.lugar;

    if (lugar.aforo < solicitud.cantidadAsistentes) {
      return { ok: false, razon: 'SOBRECUPO' };
    }

    const overlapping = await this.eventoRepo.createQueryBuilder('e')
      .where('e.lugarId = :lugarId', { lugarId: lugar.id })
      .andWhere('e.publicado = :pub', { pub: true })
      .andWhere('e.fechaInicio <= :fechaFin AND e.fechaFin >= :fechaInicio', {
        fechaFin: solicitud.fechaFin,
        fechaInicio: solicitud.fechaInicio,
      })
      .getOne();

    if (overlapping) {
      return { ok: false, razon: 'FECHA_OCUPADA', eventoExistenteId: overlapping.id };
    }

    return { ok: true };
  }

  // confirmarPublicacionEvento()
  async confirmarPublicacionEvento(solicitudId: number) {
    const ver = await this.verificarDisponibilidadEspacio(solicitudId);
    if (!ver.ok) throw new BadRequestException(`No se puede publicar: ${ver.razon}`);

    const solicitud = await this.buscarPorId(solicitudId);

    const evento = this.eventoRepo.create({
      nombre: solicitud.nombreEvento,
      descripcion: solicitud.descripcion,
      aforo: solicitud.lugar.aforo,
      lugarId: solicitud.lugarId,
      fechaInicio: solicitud.fechaInicio,
      fechaFin: solicitud.fechaFin,
      publicado: true,
      solicitudId: solicitud.id
    });

    const saved = await this.eventoRepo.save(evento);

    solicitud.estado = 'ACEPTADA';
    await this.solicitudRepo.save(solicitud);

    return saved;
  }
}
