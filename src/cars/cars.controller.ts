import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CarsService } from './cars.service';

// */ controlador -> escucha solicitudes de clientes y emite una respuesta
@Controller('cars')
export class CarsController {

  // private cars = ['Toyota', 'Honda', 'Jeep'];
  constructor(
    // inyeccion de dependencias
    private readonly carsService: CarsService
  ) {

  }

  @Get()
  getAllCars() {
    return this.carsService.findAll();
  }

  // @Get(':id')
  // getCarById(@Param('id') id:string){
  //   console.log({id});
  //   console.log(this.cars.length);
  //   // if(+id > this.cars.length-1) return 'Id out of bounds';
  //   if(+id > this.cars.length-1) throw 404;
  //   return this.cars[id];
  // }


  @Get(':id')
  getCarById(@Param('id', ParseIntPipe) id: number) {
    console.log({ id });
    // console.log(this.carsService.length);
    // if(+id > this.cars.length-1) return 'Id out of bounds';
    // if(+id > this.carsService.length-1) throw 404;
    return this.carsService.findOneById(id);
  }

  // Crear recurso
  @Post()
  createCar(@Body() body: any) {
    return body;
  }

  @Patch(':id')
  updateCar(@Param('id', ParseIntPipe) id: number,
    @Body() body: any) {
    return body;
  }

  // @Delete()
  @Delete(':id')
  deleteCar(@Param('id', ParseIntPipe) id: number) {
    return {
      method: 'delete',
      id
    }
  }
  // put / patch -> corregir un recurso

}


