import {
  IsNumber,
  IsNotEmpty,
  IsBoolean,
  IsBooleanString,
  IsOptional,
  IsString,
  IsEmail,
  IsPhoneNumber, MinLength,
  IsStrongPassword, IsEnum, IsDate,
} from 'class-validator';
import { CreateProfileDto } from '../../profile/dto/create-profile.dto';

export class CreateUserDto {

  @IsNotEmpty()
  @IsString()
  firstname: string;

  @IsNotEmpty()
  @IsString()
  lastname: string;

  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  @IsStrongPassword({
    minLength:8,
    minLowercase:1,
    minUppercase:1,
    minSymbols:1,
    minNumbers:1
  })
  password: string;

  @IsOptional()
  profile:CreateProfileDto;

  @IsBoolean()
  status: boolean;

}
