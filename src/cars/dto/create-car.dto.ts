// DTO -> Data transfer object -> objeto que nos sirve para transferir esa data en diferentes piezas de nuestra app
// Class, no interface

import { IsString } from "class-validator";

export class CreateCarDto {

    // @IsString({message: `The brand most be a cool string`})
    @IsString()
    readonly brand: string;
    
    @IsString()
    readonly model: string;

}