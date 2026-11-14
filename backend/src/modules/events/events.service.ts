import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { IsDateString, IsEmail, IsNotEmpty, IsInt, Min, IsOptional, IsString } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsDateString()
  date: string;

  @IsString()
  @IsOptional()
  location?: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  capacity?: number;
}

export class RegisterEventDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsEmail()
  email: string;
}

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateEventDto) {
    return this.prisma.event.create({
      data: {
        title: dto.title,
        description: dto.description,
        date: new Date(dto.date),
        location: dto.location || 'Online / Zoom',
        capacity: dto.capacity,
      },
    });
  }

  async findAll() {
    return this.prisma.event.findMany({
      orderBy: { date: 'asc' },
    });
  }

  async findOne(id: string) {
    const event = await this.prisma.event.findUnique({
      where: { id },
    });
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  async register(eventId: string, dto: RegisterEventDto) {
    const email = dto.email.trim().toLowerCase();
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        return await this.prisma.$transaction(async (tx) => {
          const event = await tx.event.findUnique({ where: { id: eventId } });
          if (!event) throw new NotFoundException('Event not found');
          const existing = await tx.eventRegistration.findUnique({ where: { eventId_email: { eventId, email } } });
          // A retry after a lost response returns the original receipt.
          if (existing) return { id: existing.id };
          if (event.date <= new Date()) throw new BadRequestException('Registration for this event has closed.');
          if (event.capacity !== null && await tx.eventRegistration.count({ where: { eventId } }) >= event.capacity) throw new ConflictException('This event is fully booked.');
          return tx.eventRegistration.create({ data: { eventId, fullName: dto.fullName, email }, select: { id: true } });
        }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
      } catch (error) {
        if ((error?.code === 'P2034' || error?.code === 'P2002') && attempt < 2) continue;
        throw error;
      }
    }
  }

  async registrations(eventId: string) {
    await this.findOne(eventId);
    return this.prisma.eventRegistration.findMany({ where: { eventId }, orderBy: { createdAt: 'desc' } });
  }
}
