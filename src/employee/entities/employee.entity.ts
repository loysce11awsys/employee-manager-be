import { Department } from "src/department/entities/department.entity";
import { Position } from "src/position/entities/position.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('employees')
export class Employee{
    @PrimaryGeneratedColumn()
    id:number;
        @Column({
            name: 'employee_name',
            type: 'varchar',
            length: 100
        })
        name: string;

        @Column({
            name: 'employee_email',
            type: 'varchar',
            length: 100
        })
        email: string;

        @Column({
            name: 'employee_phone_num',
            type: 'varchar',
            length: 13
        })
        phone: string;
        
        @Column({
            name: 'department_id',
            type: 'integer'
            
        })
        did: number;
        
        @Column({
            name: 'position_id',
            type: 'integer'
        })
        pid: number;
        
        @ManyToOne(() => Department, department => department.dname)
        @JoinColumn({ name: 'department_id'})
        department: Department;

        @ManyToOne(() => Position, position => position.pname)
        @JoinColumn({ name: 'position_id'})
        position: Position;


    }