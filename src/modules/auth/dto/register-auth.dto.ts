
import { LoginAuthDto } from './login-auth.dto';
import {IsNotEmpty} from "class-validator";
import { PartialType } from '@nestjs/mapped-types';

export class RegisterAuthDto extends PartialType(LoginAuthDto) {
    @IsNotEmpty()
    name: string;
    password: string;
}