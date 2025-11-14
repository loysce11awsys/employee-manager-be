import { IsString } from "class-validator";

export class CreateEmployeeDTO {
    @IsString()
    name: string;

    @IsString()
    department: string;

    @IsString()
    position: string;

    @IsString()
    email: string;

    @IsString()
    phone: string;

}
