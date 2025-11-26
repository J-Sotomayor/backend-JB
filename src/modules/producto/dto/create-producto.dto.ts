import { IsBoolean, IsDecimal, IsInt, IsNotEmpty, isNotEmpty, IsOptional, IsString } from "class-validator";
import { isDecimal } from "validator";

export class CreateProductoDto {
    @IsString()
    @IsNotEmpty()
    nombre: string;

    @IsDecimal({ decimal_digits: '2' })
    @IsNotEmpty()
    precios: number;

    @IsInt()
    @IsNotEmpty()
    stock: number;

    @IsOptional()
    @IsString()
    imagen?: string;

    @IsOptional()
    @IsString()
    descripcion?: string;

    @IsOptional()
    @IsBoolean()
    estado?: boolean;

    @IsInt()
    @IsNotEmpty()
    categoriaId: number;
}
