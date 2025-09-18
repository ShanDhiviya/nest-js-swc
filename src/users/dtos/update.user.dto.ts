import {
  IsNumber,
  IsNotEmpty,
  IsBoolean,
  IsBooleanString,
  IsOptional,
  IsString,
  IsEmail,
  IsPhoneNumber,
} from "class-validator";
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create.user.dto';


export class UpdateUserDto extends PartialType(CreateUserDto){
  id: number;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  gender: string;

  @IsNotEmpty()
  @IsString()
  country: string;

  @IsOptional()
  @IsPhoneNumber()
  phoneNumber?: string;

  @IsBoolean()
  @IsBooleanString()
  status: boolean;
}
