import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail, IsOptional, IsInt } from 'class-validator';

export class EmployeeCreateDto {
  @ApiProperty({
    description: 'Employee registration number (unique)',
    example: 'EMP001',
  })
  @IsString()
  @IsNotEmpty()
  noreg: string;

  @ApiProperty({
    description: 'Full name of the employee',
    example: 'Jane Smith',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Email address',
    example: 'jane.smith@example.com',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({
    description: 'Phone number',
    example: '+1234567890',
    required: false,
  })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({
    description: 'Job position',
    example: 'Software Engineer',
    required: false,
  })
  @IsOptional()
  @IsString()
  position?: string;

  @ApiProperty({
    description: 'Photo URL',
    example: 'https://example.com/photo.jpg',
    required: false,
  })
  @IsOptional()
  @IsString()
  photo?: string;

  @ApiProperty({
    description: 'ID of the user who created this employee',
    example: 1,
    required: false,
  })
  @IsOptional()
  @IsInt()
  createdBy?: number;
}
