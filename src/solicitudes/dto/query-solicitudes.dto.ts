import { IsIn, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { Transform } from 'class-transformer';

export class QuerySolicitudesDto {
  @IsOptional()
  @IsIn(['ACEPTADA', 'EVALUACION', 'RECHAZADA'])
  status?: 'ACEPTADA' | 'EVALUACION' | 'RECHAZADA';

  @IsOptional()
  @IsString()
  q?: string;

  @IsOptional() @Transform(({ value }) => parseInt(value, 10)) @IsInt() @Min(1)
  page: number = 1;

  @IsOptional() @Transform(({ value }) => parseInt(value, 10)) @IsInt() @Min(1) @Max(100)
  limit: number = 20;

  @IsOptional()
  @IsString()
  sort: string = 'fechaCreacion,DESC';
}
