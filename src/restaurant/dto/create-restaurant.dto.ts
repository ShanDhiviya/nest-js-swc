import { IsBoolean, IsNotEmpty, IsNumber, IsOptional } from "class-validator";

export class CreateRestaurantDto {}

export class Restaurant {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  address: string;

  @IsNotEmpty()
  phoneNumber: string;

  @IsNotEmpty()
  cuisineType: string;

  @IsOptional()
  @IsNumber({
    allowInfinity: false,
    allowNaN: false,
    maxDecimalPlaces: 2,
  })
  rating: number;

  @IsNotEmpty()
  @IsBoolean()
  isOpen: boolean;
}
