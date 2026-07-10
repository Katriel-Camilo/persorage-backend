import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('user')
export class UserModel {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({type: 'varchar', unique: true})
    username!: string;

    @Column({type: 'varchar'})
    password!: string;
}