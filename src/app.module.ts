import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { SolicitudesModule } from './solicitudes/solicitudes.module';
import { EventosModule } from './eventos/eventos.module';
import { EspaciosModule } from './espacios/espacios.module';
import { Usuario } from './entities/usuario.entity';
import { Espacio } from './entities/espacio.entity';
import { SolicitudEvento } from './entities/solicitud-evento.entity';
import { Evento } from './entities/evento.entity';
import { Inscripcion } from './entities/inscripcion.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [Usuario, Espacio, SolicitudEvento, Evento, Inscripcion],
      synchronize: false,
      logging: true
    }),
    SolicitudesModule,
    EventosModule,
    EspaciosModule
  ]
})
export class AppModule {}

