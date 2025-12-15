# Employee Management API

Clean Architecture + CQRS pattern implementation with NestJS, TypeORM, and MySQL.

## Features

- ✅ Clean Architecture (Domain → Use Cases → Infrastructure)
- ✅ CQRS Pattern (Command Query Responsibility Segregation)
- ✅ JWT Authentication
- ✅ TypeORM with MySQL
- ✅ Swagger API Documentation
- ✅ Input Validation
- ✅ Global Error Handling
- ✅ Standardized Response Format

## Installation

```bash
npm install
```

## Environment Setup

1. Copy `.env.example` to `.env`
2. Configure your MySQL database credentials
3. Create the database:

```sql
CREATE DATABASE employees_db;
```

## Running the app

```bash
# development
npm run start:dev

# production mode
npm run start:prod
```

## API Documentation

After starting the application, visit:
- Swagger UI: http://localhost:3000/api

## Architecture

```
src/
├── domain/              # Business entities and rules
├── use-cases/           # Application business logic
└── infrastructure/      # Technical implementation
```

## API Endpoints

### Authentication
- POST `/auth/login` - Login and get JWT token
- POST `/auth/register` - Register new user

### Users
- GET `/users` - Get all users
- GET `/users/:id` - Get user by ID
- POST `/users` - Create user
- PUT `/users/:id` - Update user
- DELETE `/users/:id` - Delete user

### Employees
- GET `/employees` - Get all employees
- GET `/employees/:noreg` - Get employee by noreg
- POST `/employees` - Create employee
- PUT `/employees/:noreg` - Update employee
- DELETE `/employees/:noreg` - Delete employee

## License

MIT
