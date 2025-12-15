# 🚀 Quick Start Guide

## Installation

```powershell
cd employee-app
npm install
```

## Run Development

```powershell
npm run dev
```

Open browser: `http://localhost:5173`

## Build Production

```powershell
npm run build
```

## Default Login Credentials

Check with your backend for default credentials. Example:
- Username: `admin`
- Password: `admin123`

## API Configuration

Edit `.env` file:
```env
VITE_APP_API_URL=http://localhost:3000
```

---

## 📂 File Structure Overview

```
src/
├── features/
│   ├── employee/          # Employee CRUD
│   │   ├── domain/       # Entities, UseCases, Repository
│   │   ├── data/         # API calls
│   │   ├── core/         # DI Container
│   │   └── presentation/ # UI Components
│   └── user/             # User CRUD (same structure)
├── core/helpers/
│   └── ApiHelper.ts      # HTTP client with JWT
├── router/index.ts       # Routes + Auth Guard
├── views/LoginView.vue   # Login page
└── main.ts               # App entry point
```

---

## ✨ Features

✅ **Authentication** - JWT token with auto-refresh  
✅ **Employee Management** - Full CRUD with search & filter  
✅ **User Management** - Full CRUD with role management  
✅ **Clean Architecture** - Separated layers for maintainability  
✅ **TypeScript** - Type-safe code  
✅ **Pinia** - State management  
✅ **Bootstrap 5** - Responsive UI  

---

## 🔧 Troubleshooting

### TypeScript Errors
Run `npm install` first. Errors will disappear after dependencies are installed.

### API Connection Failed
1. Check backend is running
2. Verify API URL in `.env`
3. Check CORS settings on backend

### Login Failed
1. Verify backend auth endpoint: `POST /auth/login`
2. Check credentials
3. Open browser console for error details

---

## 📞 Support

For issues or questions, check:
- README.md for detailed documentation
- Backend API documentation
- Console logs for debugging
