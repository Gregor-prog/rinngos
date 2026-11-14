import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MembershipStatus } from '@prisma/client';
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMembershipDto {
  @IsString()
  @IsNotEmpty()
  orgName: string;

  @IsString()
  @IsOptional()
  acronym?: string;

  @IsString()
  @IsNotEmpty()
  contactName: string;

  @IsString()
  @IsNotEmpty()
  contactRole: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  @IsNotEmpty()
  cac: string;

  @IsString()
  @IsNotEmpty()
  lga: string;

  @IsString()
  @IsNotEmpty()
  thematic: string;

  @IsString()
  @IsNotEmpty()
  address: string;
}

export class UpdateMembershipStatusDto {
  @IsEnum(MembershipStatus)
  status: MembershipStatus;
}

@Injectable()
export class MembershipsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateMembershipDto) {
    return this.prisma.membership.create({
      data: dto,
    });
  }

  async findAll(params: { lga?: string; status?: MembershipStatus; search?: string }) {
    const where: any = {};
    if (params.lga) where.lga = params.lga;
    if (params.status) where.status = params.status;
    if (params.search) {
      where.OR = [
        { orgName: { contains: params.search, mode: 'insensitive' } },
        { acronym: { contains: params.search, mode: 'insensitive' } },
        { email: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.membership.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.membership.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Membership record not found');
    return item;
  }

  async updateStatus(id: string, status: MembershipStatus) {
    await this.findOne(id);
    return this.prisma.membership.update({
      where: { id },
      data: {
        status,
        revalidatedAt: status === MembershipStatus.REVALIDATED ? new Date() : undefined,
      },
    });
  }

  async lookup(query: string) {
    if (typeof query !== 'string') return [];
    const search = query.trim();
    if (search.length < 3 || search.length > 100) return [];
    return this.prisma.membership.findMany({
      where: {
        status: { in: [MembershipStatus.APPROVED, MembershipStatus.REVALIDATED] },
        OR: [
          { orgName: { contains: search, mode: 'insensitive' } },
          { acronym: { contains: search, mode: 'insensitive' } },
        ],
      },
      select: { orgName: true, acronym: true, lga: true, thematic: true, status: true },
      take: 20,
      orderBy: { orgName: 'asc' },
    });
  }

  async publicDirectory(query: string) {
    const where: any = {
      status: {
        in: [MembershipStatus.APPROVED, MembershipStatus.REVALIDATED],
      },
    };

    if (query) {
      where.OR = [
        { orgName: { contains: query, mode: 'insensitive' } },
        { acronym: { contains: query, mode: 'insensitive' } },
        { lga: { contains: query, mode: 'insensitive' } },
        { thematic: { contains: query, mode: 'insensitive' } },
      ];
    }

    return this.prisma.membership.findMany({
      where,
      orderBy: { orgName: 'asc' },
      select: {
        id: true,
        orgName: true,
        acronym: true,
        lga: true,
        thematic: true,
        status: true,
        revalidatedAt: true,
      },
    });
  }
}
