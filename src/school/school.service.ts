// src/school/school.service.ts
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SchoolService {
  constructor(private prisma: PrismaService) {}

  async createSchoolWithPrincipal(body: {
    schoolName: string;
    address: string;
    principalName: string;
    principalEmail: string;
    principalPassword: string;
  }) {
    const { schoolName, address, principalName, principalEmail, principalPassword } = body;

    // 1. Check if principal email is already taken
    const existingUser = await this.prisma.user.findUnique({
      where: { email: principalEmail },
    });
    if (existingUser) {
      throw new BadRequestException('Principal email is already in use');
    }

    // 2. Hash principal password
    const hashedPassword = await bcrypt.hash(principalPassword, 10);

    // 3. Create principal user
    const principal = await this.prisma.user.create({
      data: {
        name: principalName,
        email: principalEmail,
        password: hashedPassword,
        role: 'PRINCIPAL', // assumes role enum
      },
    });

    // 4. Create school and link principal
    const school = await this.prisma.school.create({
      data: {
        name: schoolName,
        address,
        principalId: principal.id,
      },
      include: {
        principal: true,
      },
    });

    return {
      message: 'School and principal created successfully',
      school,
    };
  }

  // Fetch all schools with minimal info (for Super Admin dashboard)
  async getAllSchools() {
  return this.prisma.school.findMany({
    select: {
      id: true,
      name: true,
      address: true,
      principal: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });
}

  // Update school by ID
  async updateSchool(id: number, dto: { name?: string; address?: string }) {
    const existing = await this.prisma.school.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`School with id ${id} not found`);
    }
    return this.prisma.school.update({
      where: { id },
      data: dto,
    });
  }
}
