import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  MinLength,
  MaxLength,
  IsEmail,
  IsNumber,
  IsStrongPassword,
} from 'class-validator';
export class CreateUserDto {
  @ApiProperty({
    description: 'user name',
    example: 'John doe',
    minLength: 2,
    maxLength: 50,
  })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name: string;

  @IsEmail()
  email: string;

  @IsNumber()
  age: number;
}
