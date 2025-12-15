import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../pagination.dto';
import { UserRole } from '../../../domain/enums/user-role.enum';

export class UserFilterDto extends PaginationDto {
  @ApiProperty({
    description: 'Filter by role',
    enum: UserRole,
    required: false,
  })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @ApiProperty({
    description: 'Search by name or username',
    example: 'john',
    required: false,
  })
  @IsOptional()
  @IsString()
  search?: string;
}
