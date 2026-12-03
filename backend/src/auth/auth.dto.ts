import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';
import type {
  ChangePasswordData,
  LoginCredentials,
  RegisterProfile,
  UpdateProfile,
} from '@shared/dtos-and-types/auth';

const trimString = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

const normalizeEmail = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

const emptyToNull = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  return trimmed === '' ? null : trimmed;
};

const parseOptionalInt = ({ value }: { value: unknown }) => {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed === '') return null;
    if (/^-?\d+$/.test(trimmed)) return Number(trimmed);
  }
  return value;
};

export class RegisterDto implements RegisterProfile {
  @ApiProperty({ example: 'user@example.com' })
  @Transform(normalizeEmail)
  @IsEmail({}, { message: 'يرجى إدخال بريد إلكتروني صالح' })
  @IsNotEmpty({ message: 'يرجى إدخال البريد الإلكتروني' })
  email!: string;

  @ApiProperty({ example: 'password123', minLength: 6 })
  @IsString({ message: 'يرجى إدخال كلمة المرور' })
  @MinLength(6, { message: 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل' })
  password!: string;

  @ApiProperty({ example: 'Mohammed' })
  @Transform(trimString)
  @IsString({ message: 'يرجى إدخال الاسم الأول' })
  @IsNotEmpty({ message: 'يرجى إدخال الاسم الأول' })
  firstName!: string;

  @ApiProperty({ example: 'Ali' })
  @Transform(trimString)
  @IsString({ message: 'يرجى إدخال اسم العائلة' })
  @IsNotEmpty({ message: 'يرجى إدخال اسم العائلة' })
  lastName!: string;

  @ApiProperty({ example: '+966500000000' })
  @Transform(trimString)
  @IsString({ message: 'يرجى إدخال رقم الهاتف' })
  @IsNotEmpty({ message: 'يرجى إدخال رقم الهاتف' })
  phoneNumber!: string;

  @ApiPropertyOptional({
    example: 'https://example.com/avatar.png',
    nullable: true,
  })
  @Transform(emptyToNull)
  @IsOptional()
  @IsString({ message: 'رابط الصورة الشخصية غير صالح' })
  avatar?: string | null;

  @ApiPropertyOptional({ example: '1995-05-15', nullable: true })
  @Transform(emptyToNull)
  @IsOptional()
  @IsDateString({}, { message: 'تاريخ الميلاد غير صالح' })
  birthDate?: string | null;

  @ApiProperty({ example: 'Auditor' })
  @Transform(trimString)
  @IsString({ message: 'يرجى إدخال المسمى الوظيفي' })
  @IsNotEmpty({ message: 'يرجى إدخال المسمى الوظيفي' })
  jobTitle!: string;

  @ApiPropertyOptional({ example: 'Acme Corp', nullable: true })
  @Transform(emptyToNull)
  @IsOptional()
  @IsString({ message: 'اسم الشركة غير صالح' })
  company?: string | null;

  @ApiPropertyOptional({ example: 5, minimum: 0, nullable: true })
  @Transform(parseOptionalInt)
  @IsOptional()
  @IsInt({ message: 'سنوات الخبرة يجب أن تكون رقماً صحيحاً' })
  @Min(0, { message: 'سنوات الخبرة يجب أن تكون 0 أو أكثر' })
  experienceYears?: number | null;
}

export class LoginDto implements LoginCredentials {
  @ApiProperty({ example: 'user@example.com' })
  @Transform(normalizeEmail)
  @IsEmail({}, { message: 'يرجى إدخال بريد إلكتروني صالح' })
  @IsNotEmpty({ message: 'يرجى إدخال البريد الإلكتروني' })
  email!: string;

  @ApiProperty({ example: 'password123' })
  @IsString({ message: 'يرجى إدخال كلمة المرور' })
  @IsNotEmpty({ message: 'يرجى إدخال كلمة المرور' })
  password!: string;
}

export class UpdateProfileDto implements UpdateProfile {
  @ApiPropertyOptional({ example: 'Mohammed' })
  @Transform(trimString)
  @ValidateIf((_obj, value) => value !== undefined)
  @IsString({ message: 'يرجى إدخال الاسم الأول' })
  @IsNotEmpty({ message: 'يرجى إدخال الاسم الأول' })
  firstName?: string;

  @ApiPropertyOptional({ example: 'Ali' })
  @Transform(trimString)
  @ValidateIf((_obj, value) => value !== undefined)
  @IsString({ message: 'يرجى إدخال اسم العائلة' })
  @IsNotEmpty({ message: 'يرجى إدخال اسم العائلة' })
  lastName?: string;

  @ApiPropertyOptional({ example: '+966500000000' })
  @Transform(trimString)
  @ValidateIf((_obj, value) => value !== undefined)
  @IsString({ message: 'يرجى إدخال رقم الهاتف' })
  @IsNotEmpty({ message: 'يرجى إدخال رقم الهاتف' })
  phoneNumber?: string;

  @ApiPropertyOptional({
    example: 'https://example.com/avatar.png',
    nullable: true,
  })
  @Transform(emptyToNull)
  @IsOptional()
  @IsString({ message: 'رابط الصورة الشخصية غير صالح' })
  avatar?: string | null;

  @ApiPropertyOptional({ example: '1995-05-15', nullable: true })
  @Transform(emptyToNull)
  @IsOptional()
  @IsDateString({}, { message: 'تاريخ الميلاد غير صالح' })
  birthDate?: string | null;

  @ApiPropertyOptional({ example: 'Senior Auditor' })
  @Transform(trimString)
  @ValidateIf((_obj, value) => value !== undefined)
  @IsString({ message: 'يرجى إدخال المسمى الوظيفي' })
  @IsNotEmpty({ message: 'يرجى إدخال المسمى الوظيفي' })
  jobTitle?: string;

  @ApiPropertyOptional({ example: 'Acme Corp', nullable: true })
  @Transform(emptyToNull)
  @IsOptional()
  @IsString({ message: 'اسم الشركة غير صالح' })
  company?: string | null;

  @ApiPropertyOptional({ example: 5, minimum: 0, nullable: true })
  @Transform(parseOptionalInt)
  @IsOptional()
  @IsInt({ message: 'سنوات الخبرة يجب أن تكون رقماً صحيحاً' })
  @Min(0, { message: 'سنوات الخبرة يجب أن تكون 0 أو أكثر' })
  experienceYears?: number | null;
}

export class ChangePasswordDto implements ChangePasswordData {
  @ApiProperty({ example: 'password123' })
  @IsString({ message: 'يرجى إدخال كلمة المرور الحالية' })
  @IsNotEmpty({ message: 'يرجى إدخال كلمة المرور الحالية' })
  currentPassword!: string;

  @ApiProperty({ example: 'newPassword123', minLength: 6 })
  @IsString({ message: 'يرجى إدخال كلمة المرور الجديدة' })
  @MinLength(6, { message: 'يجب أن تتكون كلمة المرور الجديدة من 6 أحرف على الأقل' })
  newPassword!: string;
}
