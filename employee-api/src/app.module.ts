import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { UserEntity } from './infrastructure/entities/user.entity';
import { EmployeeEntity } from './infrastructure/entities/employee.entity';
import { UserRepository } from './infrastructure/repositories/user.repository';
import { EmployeeRepository } from './infrastructure/repositories/employee.repository';
import { AuthController } from './infrastructure/controllers/auth.controller';
import { UserController } from './infrastructure/controllers/user.controller';
import { EmployeeController } from './infrastructure/controllers/employee.controller';
import { LoginHandler } from './use-cases/auth/command/handler/login.handler';
import { RegisterHandler } from './use-cases/auth/command/handler/register.handler';
import { UserCreateHandler } from './use-cases/user/command/handler/user-create.handler';
import { UserUpdateHandler } from './use-cases/user/command/handler/user-update.handler';
import { UserDeleteHandler } from './use-cases/user/command/handler/user-delete.handler';
import { UserFindAllHandler } from './use-cases/user/query/handler/user-find-all.handler';
import { UserFindByIdHandler } from './use-cases/user/query/handler/user-find-by-id.handler';
import { EmployeeCreateHandler } from './use-cases/employee/command/handler/employee-create.handler';
import { EmployeeUpdateHandler } from './use-cases/employee/command/handler/employee-update.handler';
import { EmployeeDeleteHandler } from './use-cases/employee/command/handler/employee-delete.handler';
import { EmployeeFindAllHandler } from './use-cases/employee/query/handler/employee-find-all.handler';
import { EmployeeFindByIdHandler } from './use-cases/employee/query/handler/employee-find-by-id.handler';
import { JwtStrategy } from './infrastructure/auth/jwt.strategy';
import { DatabaseConfig } from './infrastructure/config/database.config';

@Module({
  imports: [
    // Environment configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Database configuration
    TypeOrmModule.forRootAsync({
      useClass: DatabaseConfig,
    }),

    // Entity repositories
    TypeOrmModule.forFeature([UserEntity, EmployeeEntity]),

    // JWT configuration
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET') || 'default-secret-key',
        signOptions: {
          expiresIn: configService.get('JWT_EXPIRATION') || '24h',
        },
      }),
      inject: [ConfigService],
      imports: [ConfigModule],
    }),

    // Passport for authentication
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],

  controllers: [AuthController, UserController, EmployeeController],

  providers: [
    // Repositories
    UserRepository,
    EmployeeRepository,

    // Auth handlers
    {
      provide: LoginHandler,
      useFactory: (userRepository: UserRepository, jwtService: JwtService) => {
        return new LoginHandler(userRepository, jwtService);
      },
      inject: [UserRepository, JwtService],
    },
    {
      provide: RegisterHandler,
      useFactory: (userRepository) => {
        return new RegisterHandler(userRepository);
      },
      inject: [UserRepository],
    },

    // User handlers
    {
      provide: UserCreateHandler,
      useFactory: (userRepository) => {
        return new UserCreateHandler(userRepository);
      },
      inject: [UserRepository],
    },
    {
      provide: UserUpdateHandler,
      useFactory: (userRepository) => {
        return new UserUpdateHandler(userRepository);
      },
      inject: [UserRepository],
    },
    {
      provide: UserDeleteHandler,
      useFactory: (userRepository) => {
        return new UserDeleteHandler(userRepository);
      },
      inject: [UserRepository],
    },
    {
      provide: UserFindAllHandler,
      useFactory: (userRepository) => {
        return new UserFindAllHandler(userRepository);
      },
      inject: [UserRepository],
    },
    {
      provide: UserFindByIdHandler,
      useFactory: (userRepository) => {
        return new UserFindByIdHandler(userRepository);
      },
      inject: [UserRepository],
    },

    // Employee handlers
    {
      provide: EmployeeCreateHandler,
      useFactory: (employeeRepository) => {
        return new EmployeeCreateHandler(employeeRepository);
      },
      inject: [EmployeeRepository],
    },
    {
      provide: EmployeeUpdateHandler,
      useFactory: (employeeRepository) => {
        return new EmployeeUpdateHandler(employeeRepository);
      },
      inject: [EmployeeRepository],
    },
    {
      provide: EmployeeDeleteHandler,
      useFactory: (employeeRepository) => {
        return new EmployeeDeleteHandler(employeeRepository);
      },
      inject: [EmployeeRepository],
    },
    {
      provide: EmployeeFindAllHandler,
      useFactory: (employeeRepository) => {
        return new EmployeeFindAllHandler(employeeRepository);
      },
      inject: [EmployeeRepository],
    },
    {
      provide: EmployeeFindByIdHandler,
      useFactory: (employeeRepository) => {
        return new EmployeeFindByIdHandler(employeeRepository);
      },
      inject: [EmployeeRepository],
    },

    // Auth strategy
    JwtStrategy,

    // Config
    DatabaseConfig,
  ],
})
export class AppModule {}
