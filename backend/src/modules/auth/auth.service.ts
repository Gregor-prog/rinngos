import { Injectable, UnauthorizedException, ConflictException, ForbiddenException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { Role } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async registerAdmin(dto: { email: string; password: string; fullName: string; role?: Role }) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });

    if (existing) {
      throw new ConflictException('User with this email already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(dto.password, salt);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email.toLowerCase(),
        passwordHash,
        fullName: dto.fullName,
        role: dto.role || Role.SECRETARIAT_ADMIN,
      },
    });

    const { passwordHash: _, ...result } = user;
    return result;
  }

  async bootstrapFirstAdmin(dto: { email: string; password: string; fullName: string }, token?: string) {
    const expectedToken = this.configService.get<string>('bootstrap.adminToken');
    if (!expectedToken || token !== expectedToken) {
      throw new ForbiddenException('Admin bootstrap is not enabled');
    }

    const existingAdmins = await this.prisma.user.count({
      where: {
        role: {
          in: [Role.SUPER_ADMIN, Role.SECRETARIAT_ADMIN],
        },
      },
    });

    if (existingAdmins > 0) {
      throw new ForbiddenException('Admin bootstrap has already been completed');
    }

    return this.registerAdmin({
      ...dto,
      role: Role.SUPER_ADMIN,
    });
  }

  async login(dto: { email: string; password: string }) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid credentials or account disabled');
    }

    const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get<string>('jwt.refreshSecret'),
      expiresIn: this.configService.get<string>('jwt.refreshExpiresIn'),
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
    };
  }
}
