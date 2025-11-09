import { IsString, MinLength } from "class-validator";

export class CreateBrandDto {
    // lo que estamos esperando del post
    @IsString()
    @MinLength(1)
    name: string;
}
