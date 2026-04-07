# Hospital Management System - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2: Configure Environment Variables

**Backend (.env):**
```
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your_jwt_secret_key
```

**Frontend (.env.local):**
```
VITE_API_URL=http://localhost:3000/api
```

### Step 3: Run Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 4: Access the Application

- 🌐 Frontend: http://localhost:5173
- 📡 Backend API: http://localhost:3000/api
- ✅ Health Check: http://localhost:3000/api/health

## 🔐 Test Login Credentials

Use any email/password combination (mock implementation):

```
Email: test@example.com
Password: password123
Role: Select from dropdown (Admin, Doctor, or Patient)
```

## 📁 Project Structure Overview

### Frontend (`frontend/`)

```
src/
├── containers/
│   ├── auth/           # Login/Signup pages & auth logic
│   ├── dashboard/      # Dashboard with stats
│   ├── patients/       # Patient list & add patient form
│   ├── appointments/   # Appointments management
│   ├── billing/        # Invoices & billing
│   └── ai-assistant/   # AI chat interface
├── layout/             # Navbar, Sidebar, MainLayout
├── routes/             # Route configuration
├── types/              # TypeScript interfaces
├── config/             # API client, constants
├── utils/              # Helper functions
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

### Backend (`backend/`)

```
server.js              # Express app with all endpoints
package.json           # Dependencies
.env                   # Configuration
```

## 🔑 Key Features

### ✅ Authentication
- Login with email/password
- Sign up with role selection
- Role-based access control
- Automatic token management

### ✅ Dashboard
- Overview statistics
- Recent appointments
- Pending tasks
- Role-specific views

### ✅ Patient Management
- View all patients
- Add new patient
- Edit patient information
- Search and filter

### ✅ Appointments
- View appointments
- Book new appointment
- Cancel appointments
- Filter by status

### ✅ Billing
- View invoices
- Track payment status
- Invoice management
- Summary statistics

### ✅ AI Assistant
- Chat interface
- Real-time messaging
- Conversation history (placeholder)

## 🛠️ Available Scripts

### Frontend

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend

```bash
npm run dev          # Start with nodemon
npm start            # Start production server
```

## 🎨 Technology Stack

### Frontend
- ⚛️ React 18.2
- 📘 TypeScript 5.2
- 🎨 Tailwind CSS 3.3
- 🧭 React Router 6.20
- 🔗 Axios 1.6
- ⚡ Vite 5.0

### Backend
- 🚀 Node.js
- 🔌 Express 4.18
- 🔐 JWT (jsonwebtoken)
- 🔒 Bcryptjs
- 📦 Cors
- 📝 Dotenv

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### Login
```
POST /auth/login
Body: { email, password }
Response: { token, user }
```

#### Signup
```
POST /auth/signup
Body: { email, password, firstName, lastName, role }
Response: { token, user }
```

#### Get Profile
```
GET /auth/profile
Headers: { Authorization: Bearer <token> }
Response: { user }
```

### Patient Endpoints

#### Get All Patients
```
GET /patients
Response: [{ id, firstName, lastName, email, phone, ... } ]
```

#### Create Patient
```
POST /patients
Body: { firstName, lastName, email, phone, ... }
Response: { id, firstName, lastName, ... }
```

### Appointment Endpoints

#### Get Appointments
```
GET /appointments
Response: [ { id, patientId, doctorId, date, time, status } ]
```

#### Book Appointment
```
POST /appointments
Body: { patientId, doctorId, date, time, reason }
Response: { id, patientId, doctorId, ... }
```

### Billing Endpoints

#### Get Invoices
```
GET /invoices
Response: [ { id, patientId, amount, status, ... } ]
```

#### Generate Invoice
```
POST /invoices/generate
Body: { patientId, appointmentId, amount, description }
Response: { id, patientId, amount, ... }
```

### Dashboard Endpoints

#### Get Statistics
```
GET /dashboard/stats
Response: { totalPatients, totalAppointments, pendingBills, ... }
```

### AI Assistant Endpoints

#### Send Message
```
POST /ai/chat
Body: { message }
Response: { id, sender, content, timestamp }
```

## 🎯 Development Tips

1. **TypeScript**: Use interfaces from `src/types/index.ts`
2. **API Calls**: Use axios client from `src/config/apiClient.ts`
3. **Context**: Each container has its own Context API provider
4. **Styling**: Use Tailwind CSS with custom colors
5. **Routing**: Protected routes check authentication

## 🔍 File Locations Quick Reference

| Feature | Location |
|---------|----------|
| Login Page | `frontend/src/containers/auth/pages/LoginPage.tsx` |
| Signup Page | `frontend/src/containers/auth/pages/SignupPage.tsx` |
| Dashboard | `frontend/src/containers/dashboard/pages/DashboardPage.tsx` |
| Patients List | `frontend/src/containers/patients/pages/PatientsListPage.tsx` |
| Add Patient | `frontend/src/containers/patients/pages/AddPatientPage.tsx` |
| Appointments | `frontend/src/containers/appointments/pages/AppointmentsPage.tsx` |
| Billing | `frontend/src/containers/billing/pages/BillingPage.tsx` |
| AI Assistant | `frontend/src/containers/ai-assistant/pages/AIAssistantPage.tsx` |
| Routes | `frontend/src/routes/AppRoutes.tsx` |
| API Client | `frontend/src/config/apiClient.ts` |
| Types | `frontend/src/types/index.ts` |
| Backend Server | `backend/server.js` |

## ⚠️ Common Issues & Solutions

### Issue: Port Already in Use
```bash
# Window
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :3000

# Kill process and restart
```

### Issue: CORS Errors
- Check `FRONTEND_URL` in backend .env
- Ensure it matches exactly with frontend URL

### Issue: Authentication Not Working
- Clear localStorage
- Check JWT_SECRET in .env
- Verify axios interceptor in apiClient.ts

### Issue: API Not Responding
- Check backend is running on port 3000
- Verify VITE_API_URL in frontend .env.local
- Check browser DevTools Network tab

## 📦 Building & Deployment

### Frontend Build
```bash
cd frontend
npm run build
# Output: dist/
```

### Backend Deployment
```bash
# Ensure PORT environment variable is set
# Install dependencies: npm install
# Run: npm start
```

## 🔒 Security Checklist

- [ ] Update JWT_SECRET in production
- [ ] Use environment variables for sensitive data
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Use HTTPS in production
- [ ] Implement proper authentication
- [ ] Add database encryption
- [ ] Set up CORS properly

## 📞 Testing the Application

1. Go to http://localhost:5173
2. Click "Sign up" or go to /signup
3. Fill in credentials with role selection
4. Click "Sign Up"
5. You'll be redirected to dashboard
6. Navigate using sidebar based on your role

## 🚀 Next Steps

1. Connect to a real database (PostgreSQL/MongoDB)
2. Implement actual authentication with JWT
3. Connect payment gateway for billing
4. Integrate real AI service
5. Add unit and E2E tests
6. Set up CI/CD pipeline
7. Deploy to production

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Express Documentation](https://expressjs.com)
- [React Router](https://reactrouter.com)

---

**Happy Coding! 🎉**

For more detailed documentation, see:
- [Main README.md](./README.md)
- [Frontend Details](./frontend/README-HMS.md)
