import { Injectable } from "@nestjs/common";
import { Employee } from "./entities/employee.entity";
import { CreateCollectionOptions, Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateEmployeeDTO } from "./dto/employee.dto";


@Injectable()
export class EmployeeService{
    constructor(
        @InjectRepository(Employee)
        private employeeRepository: Repository<Employee>,

    ){}

    async getAllEmployees(): Promise<any[]> {
        const employees = await this.employeeRepository.find({
            relations: ['department','position']
        });
        return employees.map((e) => ({
            id: e.id,
            name: e.name,
            email: e.email,
            phone: e. phone,
            did: e.department?.dname??null,
            pid: e.position?.pname??null

        }))
    }
    async create(createEmployeeDTO:CreateEmployeeDTO){
        const {name, department, position, email, phone}= createEmployeeDTO
        const newEmployee = this.employeeRepository.create({
            name: name,
            department: department,
            position: position,
            email: email,
            phone: phone
        })
    }
}