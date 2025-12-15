import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AbstractController } from './abstract.controller';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { EmployeeCreateDto } from '../dto/employee/employee-create.dto';
import { EmployeeUpdateDto } from '../dto/employee/employee-update.dto';
import { EmployeeFilterDto } from '../dto/employee/employee-filter.dto';
import { EmployeeCreateHandler } from '../../use-cases/employee/command/handler/employee-create.handler';
import { EmployeeUpdateHandler } from '../../use-cases/employee/command/handler/employee-update.handler';
import { EmployeeDeleteHandler } from '../../use-cases/employee/command/handler/employee-delete.handler';
import { EmployeeFindAllHandler } from '../../use-cases/employee/query/handler/employee-find-all.handler';
import { EmployeeFindByIdHandler } from '../../use-cases/employee/query/handler/employee-find-by-id.handler';
import { EmployeeCreateCommand } from '../../use-cases/employee/command/impl/employee-create.command';
import { EmployeeUpdateCommand } from '../../use-cases/employee/command/impl/employee-update.command';
import { EmployeeDeleteCommand } from '../../use-cases/employee/command/impl/employee-delete.command';
import { EmployeeFindAllQuery } from '../../use-cases/employee/query/impl/employee-find-all.query';
import { EmployeeFindByIdQuery } from '../../use-cases/employee/query/impl/employee-find-by-id.query';

@Controller('employees')
@ApiTags('Employees')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class EmployeeController extends AbstractController {
  constructor(
    private readonly createHandler: EmployeeCreateHandler,
    private readonly updateHandler: EmployeeUpdateHandler,
    private readonly deleteHandler: EmployeeDeleteHandler,
    private readonly findAllHandler: EmployeeFindAllHandler,
    private readonly findByIdHandler: EmployeeFindByIdHandler,
  ) {
    super();
  }

  @Post()
  @ApiOperation({ summary: 'Create a new employee' })
  @ApiResponse({ status: 201, description: 'Employee created successfully' })
  async create(@Body() dto: EmployeeCreateDto, @Request() req) {
    try {
      // Set createdBy from current user if not provided
      const createdBy = dto.createdBy || this.getCurrentUserId(req);
      
      const command = new EmployeeCreateCommand(
        dto.noreg,
        dto.name,
        dto.email,
        dto.phone,
        dto.position,
        dto.photo,
        createdBy,
      );
      const result = await this.createHandler.execute(command);
      return this.responsePresenter.success(result, 'Employee created successfully');
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all employees' })
  @ApiResponse({ status: 200, description: 'Employees retrieved successfully' })
  async findAll(@Query() filterDto: EmployeeFilterDto) {
    try {
      const query = new EmployeeFindAllQuery(
        filterDto.page,
        filterDto.limit,
        { position: filterDto.position, search: filterDto.search },
      );
      const result = await this.findAllHandler.execute(query);
      return this.responsePresenter.successWithPagination(
        result.data,
        result.total,
        filterDto.page,
        filterDto.limit,
        'Employees retrieved successfully',
      );
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }

  @Get(':noreg')
  @ApiOperation({ summary: 'Get employee by noreg' })
  @ApiResponse({ status: 200, description: 'Employee retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Employee not found' })
  async findById(@Param('noreg') noreg: string) {
    try {
      const query = new EmployeeFindByIdQuery(noreg);
      const result = await this.findByIdHandler.execute(query);
      return this.responsePresenter.success(result, 'Employee retrieved successfully');
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }

  @Put(':noreg')
  @ApiOperation({ summary: 'Update employee by noreg' })
  @ApiResponse({ status: 200, description: 'Employee updated successfully' })
  @ApiResponse({ status: 404, description: 'Employee not found' })
  async update(
    @Param('noreg') noreg: string,
    @Body() dto: EmployeeUpdateDto,
  ) {
    try {
      const command = new EmployeeUpdateCommand(
        noreg,
        dto.name,
        dto.email,
        dto.phone,
        dto.position,
        dto.photo,
      );
      const result = await this.updateHandler.execute(command);
      return this.responsePresenter.success(result, 'Employee updated successfully');
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }

  @Delete(':noreg')
  @ApiOperation({ summary: 'Delete employee by noreg' })
  @ApiResponse({ status: 200, description: 'Employee deleted successfully' })
  @ApiResponse({ status: 404, description: 'Employee not found' })
  async delete(@Param('noreg') noreg: string) {
    try {
      const command = new EmployeeDeleteCommand(noreg);
      await this.deleteHandler.execute(command);
      return this.responsePresenter.success(null, 'Employee deleted successfully');
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }
}
