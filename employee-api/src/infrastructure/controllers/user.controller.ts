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
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AbstractController } from './abstract.controller';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UserCreateDto } from '../dto/user/user-create.dto';
import { UserUpdateDto } from '../dto/user/user-update.dto';
import { UserFilterDto } from '../dto/user/user-filter.dto';
import { UserCreateHandler } from '../../use-cases/user/command/handler/user-create.handler';
import { UserUpdateHandler } from '../../use-cases/user/command/handler/user-update.handler';
import { UserDeleteHandler } from '../../use-cases/user/command/handler/user-delete.handler';
import { UserFindAllHandler } from '../../use-cases/user/query/handler/user-find-all.handler';
import { UserFindByIdHandler } from '../../use-cases/user/query/handler/user-find-by-id.handler';
import { UserCreateCommand } from '../../use-cases/user/command/impl/user-create.command';
import { UserUpdateCommand } from '../../use-cases/user/command/impl/user-update.command';
import { UserDeleteCommand } from '../../use-cases/user/command/impl/user-delete.command';
import { UserFindAllQuery } from '../../use-cases/user/query/impl/user-find-all.query';
import { UserFindByIdQuery } from '../../use-cases/user/query/impl/user-find-by-id.query';

@Controller('users')
@ApiTags('Users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UserController extends AbstractController {
  constructor(
    private readonly createHandler: UserCreateHandler,
    private readonly updateHandler: UserUpdateHandler,
    private readonly deleteHandler: UserDeleteHandler,
    private readonly findAllHandler: UserFindAllHandler,
    private readonly findByIdHandler: UserFindByIdHandler,
  ) {
    super();
  }

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  async create(@Body() dto: UserCreateDto) {
    try {
      const command = new UserCreateCommand(
        dto.name,
        dto.username,
        dto.password,
        dto.role,
      );
      const result = await this.createHandler.execute(command);
      return this.responsePresenter.success(result, 'User created successfully');
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'Users retrieved successfully' })
  async findAll(@Query() filterDto: UserFilterDto) {
    try {
      const query = new UserFindAllQuery(
        filterDto.page,
        filterDto.limit,
        { role: filterDto.role, search: filterDto.search },
      );
      const result = await this.findAllHandler.execute(query);
      return this.responsePresenter.successWithPagination(
        result.data,
        result.total,
        filterDto.page,
        filterDto.limit,
        'Users retrieved successfully',
      );
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiResponse({ status: 200, description: 'User retrieved successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    try {
      const query = new UserFindByIdQuery(id);
      const result = await this.findByIdHandler.execute(query);
      return this.responsePresenter.success(result, 'User retrieved successfully');
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update user by ID' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UserUpdateDto,
  ) {
    try {
      const command = new UserUpdateCommand(
        id,
        dto.name,
        dto.username,
        dto.password,
        dto.role,
      );
      const result = await this.updateHandler.execute(command);
      return this.responsePresenter.success(result, 'User updated successfully');
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user by ID' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    try {
      const command = new UserDeleteCommand(id);
      await this.deleteHandler.execute(command);
      return this.responsePresenter.success(null, 'User deleted successfully');
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }
}
