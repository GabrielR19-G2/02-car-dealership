import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import { v4 as uuid } from 'uuid';
import { CreateCarDto, UpdateCarDto } from './dto';
// Servicio -> encargado de la logica de negocio
// todos los servicio son providers pero no todos los providers son servicios
// providers -> clases que se pueden inyectar

@Injectable()
export class CarsService {

    private cars: Car[] = [
        // {
        //     id: uuid(),
        //     brand: 'Toyota',
        //     model: 'Corolla',
        // },
        // {
        //     // id: 2,
        //     // UUI -> generar ids unicos, no importa si se generan en el mismo instante. 
        //     id: uuid(),
        //     // DT -> declaration files
        //     brand: 'Honda',
        //     model: 'City',
        // },
        // {
        //     id: uuid(),
        //     brand: 'Jeep',
        //     model: 'Cherokee',
        // },
    ]

    public findAll() {
        return this.cars;
    }

    public findOneById(id: string) {
        const car = this.cars.find(car => car.id === id);
        if (!car)
            // interceptors expand this
            throw new NotFoundException(`Car with id '${id}' not found`);

        return car;
    }

    // create(createCarDto: CreateCarDto) { 
    create({ brand, model }: CreateCarDto) { // destructuracion 
        // (uuid(), createCarDto.brand, createCarDto.model);
        const newCar: Car = {
            id: uuid(),
            brand,
            model
            // ...createCarDto -> spread
        };

        this.cars.push(newCar);
        return newCar;
    }


    update(id: string, updateCarDto: UpdateCarDto) {
        let carDB = this.findOneById(id);

        if (updateCarDto.id && updateCarDto.id !== id)
            throw new BadRequestException(`Car id is not valid inside body`);


        this.cars = this.cars.map(car => {
            if (car.id === id) {
                carDB = {
                    ...carDB,
                    ...updateCarDto, // sobreescribiendo propiedades 
                    id,
                }
                return carDB;
            }
            return car;
        });
        return carDB; //Carro actualizado 
    }

    delete(id: string) {
        let carDB = this.findOneById(id);

        this.cars = this.cars.filter(car => car.id !== id);

        // return;
        // undefined
    }

    fillCarsWithSeedData(cars:Car[]){
        this.cars = cars;
    }
}


