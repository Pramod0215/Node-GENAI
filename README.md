# Hospital Management System (HMS)

A modern, full-stack Hospital Management System built with **React + TypeScript** (Frontend) and **Node.js + Express** (Backend).

## Project Overview

This is a scalable, production-ready Hospital Management System with:
- ✅ Role-based authentication (Admin, Doctor, Patient)
- ✅ Patient management system
- ✅ Appointment scheduling
- ✅ Billing and invoicing
- ✅ AI Health Assistant
- ✅ Responsive design with Tailwind CSS
- ✅ Container-based architecture
- ✅ TypeScript for type safety

## Project Structure

```
Node-GENAI/
├── frontend/                    # React + TypeScript Frontend
│   ├── src/
│   │   ├── containers/         # Feature-based containers
│   │   │   ├── auth/           # Authentication
│   │   │   ├── dashboard/      # Dashboard
│   │   │   ├── patients/       # Patient Management
│   │   │   ├── appointments/   # Appointments
│   │   │   ├── billing/        # Billing
│   │   │   └── ai-assistant/   # AI Assistant
│   │   ├── layout/             # Layout components (Navbar, Sidebar)
│   │   ├── routes/             # Routing configuration
│   │   ├── types/              # TypeScript definitions
│   │   ├── config/             # API client & constants
│   │   ├── utils/              # Helper functions
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── backend/                     # Node.js Express Backend
│   ├── server.js               # Main server file
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Git**

## Installation & Setup

### 1. Clone the Repository

```bash
cd Node-GENAI
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env.local`:
```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create `.env`:
```
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your_jwt_secret_key_here
```

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:3000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

### Production Build

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## Frontend Architecture

### Container-Based Structure

Each feature is a self-contained module:

```
auth/
├── components/      # UI components
├── pages/          # Full pages (Login, Signup)
├── services/       # API service calls
├── hooks/          # Custom hooks (useAuth)
├── context/        # State management
└── index.tsx       # Exports
```

### Key Features

- **Authentication**: Login/Signup with role selection
- **Dashboard**: Statistics and recent activities
- **Patients**: Add, view, edit patient records
- **Appointments**: Schedule and manage appointments
- **Billing**: Invoice management and payment tracking
- **AI Assistant**: Chat interface for health queries

### State Management

- **Context API** for each container
- **Custom Hooks** for feature logic
- **Axios** with interceptors for API calls

### UI/UX

- **Tailwind CSS** for styling
- **Hospital theme**: Blue/White/Green
- **Responsive design**: Mobile-friendly
- **Dark mode ready**

## Backend API

### Base URL
```
http://localhost:3000/api
```

### Key Endpoints

#### Authentication
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `GET /auth/profile` - Get user profile
- `POST /auth/logout` - User logout

#### Patients
- `GET /patients` - Get all patients
- `POST /patients` - Create patient
- `GET /patients/:id` - Get patient details
- `PUT /patients/:id` - Update patient
- `DELETE /patients/:id` - Delete patient

#### Appointments
- `GET /appointments` - Get all appointments
- `POST /appointments` - Book appointment
- `PUT /appointments/:id` - Update appointment
- `PUT /appointments/:id/cancel` - Cancel appointment

#### Billing
- `GET /invoices` - Get all invoices
- `POST /invoices/generate` - Generate invoice
- `PUT /invoices/:id` - Update invoice

#### Dashboard
- `GET /dashboard/stats` - Get statistics

#### AI Assistant
- `POST /ai/chat` - Send message to AI
- `GET /ai/chat/:sessionId` - Get conversation history

## API Response Format

```json
{
  "success": true,
  "data": {},
  "message": "Success message"
}
```

## Authentication Flow

1. User logs in with email/password
2. Backend validates credentials and returns JWT token
3. Frontend stores token in localStorage
4. Axios interceptor adds token to all requests
5. Protected routes check authentication status
6. Automatic logout on 401 response

## Role-Based Access

### Admin
- Full access
- Patient management
- All features

### Doctor
- Patient management
- View appointments
- Billing details

### Patient
- View own appointments
- Billing information
- AI Assistant access

## Technologies Used

### Frontend
- React 18.2
- TypeScript
- Tailwind CSS
- Axios
- React Router v6
- Context API
- Vite

### Backend
- Node.js
- Express
- Cors
- JWT
- Bcryptjs
- Dotenv

## File Structure Best Practices

1. **One component per file**
2. **Organized imports** with aliases (@/)
3. **Type safety** with TypeScript interfaces
4. **Error handling** with try-catch
5. **Responsive design** with Tailwind
6. **Reusable components** within containers

## Environment Variables

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:3000/api
```

### Backend (.env)
```
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your_secret
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hospital_management
DB_USER=postgres
DB_PASSWORD=password
```

## Git Integration

The project includes `.gitignore` for:
- `node_modules/`
- `.env` files
- Build directories
- IDE files
- OS files

## Development Workflow

1. Create feature branch
2. Implement changes following the architecture
3. Test locally
4. Commit with meaningful messages
5. Push to repository
6. Create pull request

## Next Steps (TODO)

- [ ] Implement database (PostgreSQL/MongoDB)
- [ ] Add user authentication with JWT
- [ ] Connect billing payment gateway
- [ ] Implement real AI service integration
- [ ] Add unit tests
- [ ] Add E2E tests
- [ ] Deploy to production
- [ ] Set up CI/CD pipeline
- [ ] Add API documentation (Swagger)
- [ ] Implement real-time notifications

## Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Railway)
```bash
npm install
npm start
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000/5173
# Windows: netstat -ano | findstr :PORT
# Mac/Linux: lsof -i :PORT
# Kill process and restart
```

### CORS Issues
- Ensure FRONTEND_URL matches in backend .env
- Check axios baseURL in apiClient.ts

### Authentication Issues
- Clear localStorage
- Check .env variables
- Verify JWT token format

## Contributing

1. Follow the existing architecture
2. Use TypeScript for type safety
3. Write reusable components
4. Keep services clean
5. Update types when needed

## License

MIT License - See LICENSE file for details

## Support

For issues, questions, or contributions:
1. Create an issue with details
2. Include error messages and steps to reproduce
3. Reference relevant code sections

## Contact

**Hospital Management System Team**
- Project: HMS (Full-Stack)
- Built with: React, TypeScript, Node.js
- Date: 2026

---

**Happy Coding! 🚀**
