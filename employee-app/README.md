# Employee Management App

Employee Management Application dengan Clean Architecture menggunakan Vue 3 + TypeScript + Pinia.

## 🏗️ Arsitektur

Aplikasi ini menggunakan **Clean Architecture** dengan pemisahan layer yang jelas:

```
src/
├── features/                    # Feature modules
│   ├── employee/               # Employee feature
│   │   ├── core/di/           # Dependency Injection
│   │   ├── data/              # Data layer (API calls)
│   │   ├── domain/            # Business logic
│   │   └── presentation/      # UI layer
│   └── user/                  # User feature
│       ├── core/di/
│       ├── data/
│       ├── domain/
│       └── presentation/
├── core/
│   └── helpers/
│       └── ApiHelper.ts       # HTTP client dengan JWT interceptor
├── router/                    # Vue Router configuration
├── views/                     # Shared views (Login)
├── App.vue                    # Root component
└── main.ts                    # Application entry point
```

### Layer Breakdown

#### 1. Domain Layer
- **Entity**: Data models
- **Repository Interface**: Abstraksi data access
- **UseCases**: Business logic operations

#### 2. Data Layer
- **DataSource Interface**: Abstraksi API calls
- **DataSource Implementation**: Actual API implementation
- **Repository Implementation**: Implements domain repository

#### 3. Core Layer
- **DI Container**: Dependency injection & orchestration

#### 4. Presentation Layer
- **Views**: Page components
- **Components**: Reusable UI components
- **Stores**: Pinia state management
- **Composables**: Reusable composition functions (optional)

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
cd employee-app
npm install
```

### Environment Configuration

Create `.env` file:

```env
VITE_APP_API_URL=http://localhost:3000
```

### Run Development Server

```bash
npm run dev
```

Application will run on `http://localhost:5173`

### Build for Production

```bash
npm run build
```

---

## 📱 Features

### 1. Authentication
- ✅ Login with JWT token
- ✅ Auto logout on token expiry
- ✅ Protected routes with auth guard
- ✅ Persistent authentication (localStorage)

### 2. Employee Management
- ✅ List employees with pagination
- ✅ Search by name/email
- ✅ Filter by position
- ✅ Add new employee
- ✅ Edit employee
- ✅ Delete employee with confirmation
- ✅ Form validation

### 3. User Management
- ✅ List users with pagination
- ✅ Search by name/username
- ✅ Filter by role (Admin/User)
- ✅ Add new user
- ✅ Edit user
- ✅ Delete user with confirmation
- ✅ Password handling (optional on edit)

---

## 🔐 API Integration

### Base URL
```
http://localhost:3000
```

### Endpoints

#### Auth
```
POST /auth/login
Body: { username, password }
Response: { access_token, user }
```

#### Employees
```
GET    /employees              # List with pagination
GET    /employees/:noreg       # Get by noreg
POST   /employees              # Create
PUT    /employees/:noreg       # Update
DELETE /employees/:noreg       # Delete
```

#### Users
```
GET    /users                  # List with pagination
GET    /users/:id              # Get by ID
POST   /users                  # Create
PUT    /users/:id              # Update
DELETE /users/:id              # Delete
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Vue 3 (Composition API) |
| Language | TypeScript |
| State Management | Pinia |
| HTTP Client | Axios |
| Routing | Vue Router |
| UI Framework | Bootstrap 5 |
| Build Tool | Vite |

---

## 📝 Usage Examples

### Create New Feature

Follow the Clean Architecture pattern:

```
src/features/your-feature/
├── core/di/YourFeatureContainer.ts
├── data/
│   ├── datasource/
│   │   ├── IYourFeatureDataSource.ts
│   │   └── YourFeatureDataSourceWebapi.ts
│   └── repository/
│       └── YourFeatureRepositoryImpl.ts
├── domain/
│   ├── entity/YourFeatureEntity.ts
│   ├── repository/IYourFeatureRepository.ts
│   └── usecases/
│       ├── YourFeatureUsecasePaging.ts
│       ├── YourFeatureUsecaseAdd.ts
│       ├── YourFeatureUsecaseUpdate.ts
│       └── YourFeatureUsecaseDelete.ts
└── presentation/
    ├── components/
    │   ├── YourFeatureTable.vue
    │   └── YourFeatureFormModal.vue
    ├── stores/yourFeatureStore.ts
    └── views/YourFeatureView.vue
```

### Add New Route

In `src/router/index.ts`:

```typescript
{
  path: '/your-feature',
  name: 'your-feature',
  component: () => import('@/features/your-feature/presentation/views/YourFeatureView.vue'),
  meta: { requiresAuth: true },
}
```

---

## 🔒 Security

- JWT token stored in localStorage
- Automatic token injection in API requests
- Auto redirect to login on 401 Unauthorized
- Route guards for protected pages
- Password fields properly handled

---

## 📦 Project Structure

```
employee-app/
├── src/
│   ├── features/              # Feature modules (Employee, User)
│   ├── core/                  # Core services & helpers
│   ├── router/                # Routing configuration
│   ├── views/                 # Shared views
│   ├── App.vue
│   ├── main.ts
│   └── vite-env.d.ts
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🎨 UI Components

### Bootstrap 5 Classes Used
- Card, Table, Form controls
- Buttons, Badges, Alerts
- Modal dialogs
- Pagination
- Navbar & Navigation
- Spinner (loading state)

---

## 🧪 Development Notes

### TypeScript Errors
Ignore compile errors during development - they will be resolved after running `npm install`.

### API Response Format
Expected backend response format:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    "data": [...],
    "total": 100,
    "page": 1,
    "limit": 10
  }
}
```

---

## 📄 License

MIT

---

## 👥 Author

Clean Architecture Implementation for Employee Management System
