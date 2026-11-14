import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { IsArray, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class QueryClinicDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  query: string;
}

export class CreateClinicKBDto {
  @IsArray()
  @IsString({ each: true })
  keywords: string[];

  @IsString()
  @IsNotEmpty()
  answer: string;

  @IsString()
  @IsOptional()
  category?: string;
}

@Injectable()
export class ClinicService {
  constructor(private prisma: PrismaService) {}

  async query(q: string) {
    const s = q.toLowerCase();
    const allKb = await this.prisma.clinicKB.findMany({ orderBy: { updatedAt: 'desc' } });

    if (allKb.length === 0) {
      // Fallback default response if database has not been seeded
      return {
        query: q,
        answer:
          'The guidance library is awaiting reviewed entries. Please contact the Secretariat for help with this question.',
      };
    }

    let best = null;
    let score = 0;

    allKb.forEach((item) => {
      let n = item.keywords.filter((k) => s.includes(k.toLowerCase())).length;
      if (n > score) {
        score = n;
        best = item;
      }
    });

    return {
      query: q,
      answer: best
        ? best.answer
        : 'No reviewed entry matches this question. Please contact the Secretariat for further guidance.',
    };
  }

  async findAllKB() {
    return this.prisma.clinicKB.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async createKB(dto: CreateClinicKBDto) {
    return this.prisma.clinicKB.create({
      data: dto,
    });
  }

  async updateKB(id: string, dto: Partial<CreateClinicKBDto>) {
    const existing = await this.prisma.clinicKB.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('KB Entry not found');

    return this.prisma.clinicKB.update({
      where: { id },
      data: dto,
    });
  }

  async deleteKB(id: string) {
    const existing = await this.prisma.clinicKB.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('KB Entry not found');

    return this.prisma.clinicKB.delete({ where: { id } });
  }
}
