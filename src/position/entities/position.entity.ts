import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('positions')
export class Position{
    @PrimaryGeneratedColumn()
    id:number;
        @Column({
            name: 'position_name',
            type: 'varchar',
            length: 50
        })
        pname: string;
}