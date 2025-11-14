import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('departments')
export class Department{
    @PrimaryGeneratedColumn()
    id:number;
    @Column({
        name: 'department_name',
        type: 'varchar',
        length: 30
    })
    dname: string;
}