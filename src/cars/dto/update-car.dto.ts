// DTO -> Data transfer object -> objeto que nos sirve para transferir esa data en diferentes piezas de nuestra app
// Class, no interface

import { IsOptional, IsString, IsUUID } from "class-validator";

export class UpdateCarDto {

    @IsString()
    @IsUUID()
    @IsOptional()
    readonly id?: string;
    
    @IsString()
    @IsOptional()
    readonly brand?: string;
    
    @IsString()
    @IsOptional()
    readonly model?: string;

}