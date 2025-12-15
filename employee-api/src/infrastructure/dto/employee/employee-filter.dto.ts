import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../pagination.dto';

export class EmployeeFilterDto extends PaginationDto {
  @ApiProperty({
    description: 'Filter by position',
    example: 'Software Engineer',
    required: false,
  })
  @IsOptional()
  @IsString()
  position?: string;

  @ApiProperty({
    description: 'Search by name, noreg, or email',
    example: 'jane',
    required: false,
  })
  @IsOptional()
  @IsString()
  search?: string;
}
