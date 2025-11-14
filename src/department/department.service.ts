import { InjectRepository } from "@nestjs/typeorm";
import { Department } from "./entities/department.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class DepartmentService{
    constructor(
        @InjectRepository(Department)
        private departmentRepository: Repository<Department>,
    ){}

    async getAllDepartments(): Promise<Department[]> {
        return await this.departmentRepository.find();
    }
}