# Hospital Management System - Frontend

A modern, scalable Hospital Management System frontend built with React, TypeScript, and Tailwind CSS.

## Features

- **Authentication System**: Role-based authentication (Admin, Doctor, Patient)
- **Dashboard**: Overview with statistics and recent activities
- **Patient Management**: Add, view, and edit patient records
- **Appointments**: Schedule and manage appointments
- **Billing**: Invoice generation and payment tracking
- **AI Assistant**: Chat interface for patient health queries
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **State Management**: Context API for state management per container

## Tech Stack

- **React 18.2** - UI library
- **TypeScript** - Type safety
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Context API** - State management

## Project Structure

```
frontend/
├── src/
│   ├── containers/
│   │   ├── auth/                 # Authentication container
│   │   │   ├── components/       # Auth-specific components
│   │   │   ├── pages/            # Login and Signup pages
│   │   │   ├── services/         # Auth service calls
│   │   │   ├── hooks/            # useAuth hook
│   │   │   ├── context/          # AuthContext provider
│   │   │   └── index.tsx         # Container exports
│   │   ├── dashboard/            # Dashboard container
│   │   ├── patients/             # Patient management container
│   │   ├── appointments/         # Appointment management container
│   │   ├── billing/              # Billing container
│   │   └── ai-assistant/         # AI assistant container
│   ├── layout/                   # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── MainLayout.tsx
│   ├── routes/                   # Routing configuration
│   │   └── AppRoutes.tsx
│   ├── types/                    # TypeScript type definitions
│   ├── config/                   # Configuration files
│   │   ├── apiClient.ts          # Axios instance with interceptors
│   │   └── constants.ts          # App constants
│   ├── utils/                    # Utility functions
│   │   └── helpers.ts
│   ├── App.tsx                   # Main App component
│   └── main.tsx                  # Entry point
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite configuration
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file for environment variables:
```env
VITE_API_URL=http://localhost:3000/api
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
npm run build
```

### Preview

Preview the production build:

```bash
npm run preview
```

## Architecture

### Container-Based Structure

Each feature is organized as a self-contained container with its own:
- **Components**: Reusable UI components specific to that feature
- **Pages**: Full-page components for routing
- **Services**: API service calls
- **Hooks**: Custom hooks for that feature
- **Context**: State management via Context API

### Example: Auth Container

```
auth/
├── components/
│   └── (specific login/signup components)
├── pages/
│   ├── LoginPage.tsx
│   └── SignupPage.tsx
├── services/
│   └── authService.ts
├── hooks/
│   └── useAuth.ts
├── context/
│   └── AuthContext.tsx
└── index.tsx
```

### Global Shared Resources

- **Layout**: Navbar, Sidebar, MainLayout
- **Types**: Centralized type definitions
- **Config**: API client, constants
- **Utils**: Helper functions

## Key Components

### Navbar
- User profile display
- Logout functionality
- Role indicator

### Sidebar
- Collapsible navigation menu
- Role-based menu items
- Active route highlighting

### Protected Routes
- Role-based access control
- Automatic redirection for unauthorized access
- Loading states during authentication check

## State Management

Each container manages its own state using Context API:

```typescript
// Example: useAuth hook
const { user, login, logout, isAuthenticated } = useAuth();
```

## API Integration

Axios client with request/response interceptors:

```typescript
// Automatic token injection in headers
// 401 error handling with auto-logout
// Centered API configuration
```

## Styling

Using Tailwind CSS with custom colors:

```
primary: Blue shades (#0ea5e9 - #075985)
success: Green shades (#22c55e - #16a34a)
warning: Amber shades (#f59e0b - #d97706)
danger: Red shades (#ef4444 - #dc2626)
```

## Role-Based Access

### Admin
- Full access to all features
- Patient management
- Appointment oversight
- Billing management

### Doctor
- Patient management
- Appointment scheduling
- Billing details

### Patient
- View own appointments
- Billing information
- AI Assistant access

## Environment Variables

```
VITE_API_URL=http://localhost:3000/api
```

## Contributing

1. Follow the container-based structure
2. Use TypeScript for type safety
3. Create reusable components
4. Keep business logic in services
5. Use custom hooks for feature logic

## License

MIT License

## Support

For issues and questions, please contact the development team.
