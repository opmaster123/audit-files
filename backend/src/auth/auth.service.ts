import {
  Injectable,
  ConflictException,
  BadRequestException,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import type {
  RegisterDto,
  UpdateProfileDto,
  ChangePasswordDto,
  LoginDto,
} from './auth.dto';
import * as bcrypt from 'bcrypt';
import * as express from 'express';

function safeUser(user: any) {
  if (!user) return null;
  const { password, ...result } = user;
  return result;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async getMe(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    if (!user) return null;

    return safeUser(user);
  }

  async register(data: RegisterDto, response: express.Response) {
    const email = data.email.trim().toLowerCase();
    const firstName = data.firstName.trim();
    const lastName = data.lastName.trim();
    const phoneNumber = data.phoneNumber.trim();
    const jobTitle = data.jobTitle.trim();

    const existing = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existing) {
      throw new ConflictException('البريد الإلكتروني مسجل بالفعل');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        avatar: data.avatar ?? null,
        phoneNumber,
        birthDate: data.birthDate ? new Date(data.birthDate) : null,
        jobTitle,
        company: data.company ?? null,
        experienceYears: data.experienceYears ?? null,
      },
    });

    const payload = { sub: user.id, email: user.email };
    const access_token = this.jwtService.sign(payload);

    response.cookie('token', access_token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    this.logger.log(`New user registered successfully: ${user.email} (ID: ${user.id})`);
    return { success: true };
  }

  async login(data: LoginDto, response: express.Response) {
    const email = data.email.trim().toLowerCase();

    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      this.logger.warn(`Failed login attempt - user not found: ${email}`);
      throw new UnauthorizedException(
        'البريد الإلكتروني أو كلمة المرور غير صحيحة',
      );
    }

    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) {
      this.logger.warn(`Failed login attempt - invalid password for: ${email}`);
      throw new UnauthorizedException(
        'البريد الإلكتروني أو كلمة المرور غير صحيحة',
      );
    }

    const payload = { sub: user.id, email: user.email };
    const access_token = this.jwtService.sign(payload);

    response.cookie('token', access_token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    this.logger.log(`User logged in successfully: ${user.email} (ID: ${user.id})`);
    return { success: true };
  }

  async logout(response: express.Response) {
    response.cookie('token', '', {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/',
      expires: new Date(0),
    });

    this.logger.log('User logged out');
    return { success: true };
  }

  async updateProfile(userId: string, data: UpdateProfileDto) {
    if (
      'email' in data &&
      (data as Record<string, unknown>).email !== undefined
    ) {
      throw new BadRequestException('لا يمكن تغيير البريد الإلكتروني بعد التسجيل');
    }

    const updateData: Record<string, any> = {};
    if (data.firstName !== undefined) {
      updateData.firstName = data.firstName.trim();
    }
    if (data.lastName !== undefined) {
      updateData.lastName = data.lastName.trim();
    }
    if (data.phoneNumber !== undefined) {
      updateData.phoneNumber = data.phoneNumber.trim();
    }
    if (data.avatar !== undefined) updateData.avatar = data.avatar ?? null;
    if (data.birthDate !== undefined) {
      updateData.birthDate = data.birthDate ? new Date(data.birthDate) : null;
    }
    if (data.jobTitle !== undefined) {
      updateData.jobTitle = data.jobTitle.trim();
    }
    if (data.company !== undefined) updateData.company = data.company ?? null;
    if (data.experienceYears !== undefined) {
      updateData.experienceYears = data.experienceYears ?? null;
    }

    const user = await this.prisma.user.update({
      where: { id: userId },
      data: updateData,
    });

    this.logger.log(`User profile updated successfully for ID: ${userId}`);
    return safeUser(user);
  }

  async changePassword(userId: string, data: ChangePasswordDto) {

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      this.logger.warn(`Change password attempt failed - user not found: ${userId}`);
      throw new UnauthorizedException('المستخدم غير موجود');
    }

    const isMatch = await bcrypt.compare(data.currentPassword, user.password);
    if (!isMatch) {
      this.logger.warn(
        `Change password attempt failed - incorrect current password for user: ${userId}`,
      );
      throw new BadRequestException('كلمة المرور الحالية غير صحيحة');
    }

    const hashedPassword = await bcrypt.hash(data.newPassword, 10);
    await this.prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    this.logger.log(`User changed password successfully for ID: ${userId}`);
    return { success: true, message: 'تم تحديث كلمة المرور بنجاح' };
  }
}
