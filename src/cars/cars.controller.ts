import { Body, Controller, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

// */ controlador -> escucha solicitudes de clientes y emite una respuesta
// No maneja logica del negocio. 
@Controller('cars')
// @UsePipes(ValidationPipe)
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
  // getCarById(@Param('id', new ParseUUIDPipe({ version: '5', })) id: string) {
  getCarById(@Param('id', new ParseUUIDPipe()) id: string) {
    console.log({ id });
    // console.log(this.carsService.length);
    // if(+id > this.cars.length-1) return 'Id out of bounds';
    // if(+id > this.carsService.length-1) throw 404;
    return this.carsService.findOneById(id);
  }

  // Crear recurso
  @Post()
  // @UsePipes(ValidationPipe) // DRY
  createCar(@Body() createCarDto: CreateCarDto) {
    console.log({createCarDto});
    return this.carsService.create(createCarDto);
  }

  @Patch(':id')
  updateCar(@Param('id', ParseUUIDPipe) id: string,
    @Body() updateCarDto: UpdateCarDto) {
      console.log(updateCarDto);
    return this.carsService.update(id, updateCarDto);
  }

  // @Delete()
  @Delete(':id')
  deleteCar(@Param('id', ParseUUIDPipe) id: string) {
    return this.carsService.delete(id);
  }
  // put / patch -> corregir un recurso

}


