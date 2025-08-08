// src/school/dto/update-school.dto.ts

import { IsOptional, IsString } from 'class-validator';

export class UpdateSchoolDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  address?: string;

  // add other updatable fields as needed
}
