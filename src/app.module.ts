import { Module } from '@nestjs/common';
import { CarsModule } from './cars/cars.module';
import { BrandsModule } from './brands/brands.module';
import { SeedModule } from './seed/seed.module';
// modulo principal (app.module.ts), referencias a la app
// @module -> building block, agrupan y desacoplan un conjunto d efuncionalidad especifica por dominio
// a
@Module({
  imports: [CarsModule, BrandsModule, SeedModule],
  controllers: [], // controlan rutas, escuchan solicitud y emiten una respuesta, crud
  providers: [],
  exports: [],
})
export class AppModule {}
