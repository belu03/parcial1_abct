import { Transform } from 'class-transformer';
import { IsNotEmpty } from 'class-validator';

export class CreatePersonaDto {

    @IsNotEmpty({ message: 'La cédula de identidad es obligatoria' })
    @IsInt()
    ci: number;
    nombres: string;
    primer_apellido: string;
    segundo_apellido: string;
    fecha_nacimiento: Date;
}
