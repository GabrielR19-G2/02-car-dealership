import { Injectable, NotFoundException } from '@nestjs/common';
// Servicio -> encargado de la logica de negocio
// todos los servicio son providers pero no todos los providers son servicios
// providers -> clases que se pueden inyectar

@Injectable()
export class CarsService {

    private cars = [
        {
            id: 1,
            brand: 'Toyota',
            model: 'Corolla'
        },
        {
            id: 2,
            brand: 'Honda',
            model: 'City'
        },
        {
            id: 3,
            brand: 'Jeep',
            model: 'Cherokee'
        },
    ]

    public findAll() {
        return this.cars;
    }

    public findOneById(id: number) {
        const car = this.cars.find(car => car.id === id);
        if (!car)
            // interceptors expand this
            throw new NotFoundException(`Car with id '${id}' not found`);

        return car;
    }
}


