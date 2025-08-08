// src/school/dto/create-school.dto.ts
import { IsString, IsNotEmpty, MinLength, IsEmail } from 'class-validator';

export class CreateSchoolDto {
  @IsString()
  @IsNotEmpty()
  schoolName: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  principalName: string;

  @IsEmail()
  @IsNotEmpty()
  principalEmail: string;

  @IsString()
  @MinLength(6)
  principalPassword: string;
}
