import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity('personas')
export class Persona {
    @PrimaryColumn('identity')
    id: number;

    @Column('varchar', { length: 8 })
    ci: number; 

    @Column('varchar', { length: 30 })
    nombres: string;

    @Column('varchar', { length: 50 })
    primerApellido: string;

    @Column('varchar', { length: 50 })
    segundo_apellido: string;   

    @Column({name: 'fecha_nacimiento'})
    fecha_nacimiento: Date;
}
