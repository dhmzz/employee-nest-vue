# Employee Management API - Setup Guide

## Prerequisites

- Node.js (v18 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Installation Steps

### 1. Install Dependencies

```bash
cd employee-app
npm install
```

### 2. Database Setup

#### Option A: Manual Setup

1. Login to MySQL:
```bash
mysql -u root -p
```

2. Run the initialization script:
```bash
source database/init.sql
```

#### Option B: Command Line

```bash
mysql -u root -p < database/init.sql
```

### 3. Environment Configuration

1. Copy the `.env` file and configure your settings:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
DB_DATABASE=employees_db

# Application Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=24h
```

**Important**: Change the `JWT_SECRET` to a strong random string for production!

### 4. Run the Application

#### Development Mode

```bash
npm run start:dev
```

#### Production Mode

```bash
npm run build
npm run start:prod
```

## Testing the API

### 1. Access Swagger Documentation

Open your browser and navigate to:
```
http://localhost:3000/api/docs
```

### 2. Test Authentication

#### Register a new user (POST /api/auth/register)

```json
{
  "name": "Test User",
  "username": "testuser",
  "password": "password123",
  "role": "user"
}
```

#### Login (POST /api/auth/login)

```json
{
  "username": "testuser",
  "password": "password123"
}
```

Response will include an `accessToken`. Copy this token.

### 3. Test Protected Endpoints

Click "Authorize" button in Swagger UI and paste your token:
```
Bearer your-access-token-here
```

Now you can test all protected endpoints:
- GET /api/users
- POST /api/users
- GET /api/employees
- POST /api/employees
- etc.

## API Endpoints Summary

### Authentication (Public)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token

### Users (Protected - Requires JWT)
- `GET /api/users` - Get all users (with pagination & filters)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Employees (Protected - Requires JWT)
- `GET /api/employees` - Get all employees (with pagination & filters)
- `GET /api/employees/:noreg` - Get employee by registration number
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:noreg` - Update employee
- `DELETE /api/employees/:noreg` - Delete employee

## Example Requests

### Create Employee

```bash
curl -X POST http://localhost:3000/api/employees \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "noreg": "EMP004",
    "name": "Alice Brown",
    "email": "alice@example.com",
    "phone": "+1234567890",
    "position": "Data Analyst"
  }'
```

### Get All Employees with Filters

```bash
curl -X GET "http://localhost:3000/api/employees?page=1&limit=10&search=alice" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Architecture Overview

This application follows **Clean Architecture** with **CQRS Pattern**:

```
src/
├── domain/              # Business entities & rules (framework-independent)
│   ├── entities/
│   ├── repositories/    # Repository interfaces
│   └── enums/
│
├── use-cases/           # Application business logic
│   ├── base/            # Base handlers for reusability
│   ├── auth/            # Authentication use cases
│   ├── user/            # User CRUD use cases
│   │   ├── command/     # Write operations (Create, Update, Delete)
│   │   └── query/       # Read operations (FindAll, FindById)
│   └── employee/        # Employee CRUD use cases
│       ├── command/
│       └── query/
│
└── infrastructure/      # Technical implementation details
    ├── controllers/     # HTTP controllers
    ├── entities/        # TypeORM entities (MySQL)
    ├── repositories/    # Repository implementations
    ├── dto/             # Request/Response DTOs
    ├── auth/            # JWT strategy & guards
    ├── filters/         # Exception filters
    ├── pipes/           # Validation pipes
    └── config/          # Configuration files
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, change the PORT in `.env`:
```env
PORT=3001
```

### Database Connection Error

1. Make sure MySQL is running
2. Verify credentials in `.env`
3. Ensure database exists: `CREATE DATABASE employees_db;`

### TypeScript Compilation Errors

```bash
npm install
npm run build
```

### JWT Token Expired

Login again to get a new token. Default expiration is 24 hours.

## Default Test Credentials

After running `database/init.sql`, you can use:

**Admin User:**
- Username: `admin`
- Password: `password123`

**Regular User:**
- Username: `user`
- Password: `password123`

## Development Tips

1. **Hot Reload**: Use `npm run start:dev` for automatic restart on file changes
2. **Debugging**: Add breakpoints in VS Code with launch configuration
3. **Database Changes**: Never set `synchronize: true` in production!
4. **Validation**: All DTOs have class-validator decorators
5. **Error Handling**: Global exception filter handles all errors

## Production Deployment Checklist

- [ ] Change `JWT_SECRET` to a strong random string
- [ ] Set `NODE_ENV=production`
- [ ] Set `synchronize: false` in database config
- [ ] Use environment-specific `.env` files
- [ ] Enable HTTPS
- [ ] Setup database backups
- [ ] Configure CORS properly
- [ ] Add rate limiting
- [ ] Setup logging service
- [ ] Add health check endpoint

## License

MIT

## Support

For issues and questions, please check the Swagger documentation at `/api/docs` or review the code architecture.
