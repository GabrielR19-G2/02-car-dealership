import { Module } from '@nestjs/common';
import { CarsModule } from './cars/cars.module';
// modulo principal (app.module.ts), referencias a la app
// @module -> building block, agrupan y desacoplan un conjunto d efuncionalidad especifica por dominio
// a
@Module({
  imports: [CarsModule],
  controllers: [], // controlan rutas, escuchan solicitud y emiten una respuesta, crud
  providers: [],
  exports: [],
})
export class AppModule {}
