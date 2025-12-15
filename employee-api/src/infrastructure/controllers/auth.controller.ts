import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AbstractController } from './abstract.controller';
import { LoginDto } from '../dto/auth/login.dto';
import { RegisterDto } from '../dto/auth/register.dto';
import { LoginHandler } from '../../use-cases/auth/command/handler/login.handler';
import { RegisterHandler } from '../../use-cases/auth/command/handler/register.handler';
import { LoginCommand } from '../../use-cases/auth/command/impl/login.command';
import { RegisterCommand } from '../../use-cases/auth/command/impl/register.command';

@Controller('auth')
@ApiTags('Authentication')
export class AuthController extends AbstractController {
  constructor(
    private readonly loginHandler: LoginHandler,
    private readonly registerHandler: RegisterHandler,
  ) {
    super();
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'User login' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() loginDto: LoginDto) {
    try {
      const command = new LoginCommand(loginDto.username, loginDto.password);
      const result = await this.loginHandler.execute(command);
      return this.responsePresenter.success(result, 'Login successful');
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'User registration' })
  @ApiResponse({ status: 201, description: 'Registration successful' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async register(@Body() registerDto: RegisterDto) {
    try {
      const command = new RegisterCommand(
        registerDto.name,
        registerDto.username,
        registerDto.password,
        registerDto.role,
      );
      const result = await this.registerHandler.execute(command);
      return this.responsePresenter.success(result, 'Registration successful');
    } catch (error) {
      return this.responsePresenter.error(error.message);
    }
  }
}
