import { Body, Controller, Get, Post } from "@nestjs/common";
import { EmployeeService } from "./employee.service";
import { CreateEmployeeDTO } from "./dto/employee.dto";

@Controller('employees')
export class EmployeeController {
    constructor(private readonly employeeService: EmployeeService) {}
    @Get('/all')
    async findAllEmployee()  {
        return this.employeeService.getAllEmployees();
    }

    @Post('/create')
    create(@Body() createEmployeeDTO: CreateEmployeeDTO)  {
        return this.employeeService.create(createEmployeeDTO);
    }
}