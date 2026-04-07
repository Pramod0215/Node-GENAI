# Hospital Management System - Backend

A scalable backend API for a Hospital Management System built with Node.js, Express, and MongoDB.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **Patient Management**: Complete CRUD operations for patient records
- **Appointment Scheduling**: Book, manage, and track appointments with conflict prevention
- **Billing System**: Generate invoices, track payments, and manage billing cycles
- **AI Assistant**: Integrated AI chat functionality for patient support
- **Container-based Architecture**: Modular, scalable, and maintainable codebase

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Joi
- **Security**: Helmet, CORS, Rate Limiting
- **AI Integration**: OpenAI API (optional)

## Project Structure

```
src/
├── containers/                 # Feature-based modules
│   ├── auth/                  # Authentication module
│   │   ├── auth.controller.js
│   │   ├── auth.service.js
│   │   ├── auth.model.js
│   │   ├── auth.routes.js
│   │   └── auth.validation.js
│   ├── patients/              # Patient management
│   ├── appointments/          # Appointment scheduling
│   ├── billing/               # Billing & invoicing
│   └── ai-assistant/          # AI chat functionality
├── config/                    # Configuration files
│   ├── db.js                 # Database connection
│   └── env.js                # Environment validation
├── middlewares/              # Custom middleware
│   ├── auth.middleware.js    # JWT authentication
│   └── error.middleware.js   # Global error handling
└── utils/                    # Utility functions
    ├── logger.js            # Logging utility
    └── apiResponse.js       # Standardized API responses
├── app.js                    # Express app configuration
└── server.js                 # Server entry point
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hospital-management-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `.env.example` to `.env`
   - Update the following variables:
     ```env
     NODE_ENV=development
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/hospital_management
     JWT_SECRET=your_super_secret_jwt_key_here
     JWT_EXPIRE=7d
     OPENAI_API_KEY=your_openai_api_key_here  # Optional
     ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Start the server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Patients
- `GET /api/patients` - Get all patients (with filtering/pagination)
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create new patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient
- `GET /api/patients/stats` - Get patient statistics

### Appointments
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `PATCH /api/appointments/:id/cancel` - Cancel appointment
- `GET /api/appointments/slots/:doctorId/:date` - Get available slots
- `GET /api/appointments/stats` - Get appointment statistics

### Billing
- `GET /api/billing` - Get all invoices
- `GET /api/billing/:id` - Get invoice by ID
- `POST /api/billing` - Create invoice
- `PUT /api/billing/:id` - Update invoice
- `PATCH /api/billing/:id/pay` - Mark as paid
- `PATCH /api/billing/:id/cancel` - Cancel invoice
- `POST /api/billing/generate/:appointmentId` - Generate invoice for appointment
- `GET /api/billing/stats` - Get billing statistics

### AI Assistant
- `POST /api/ai/chat` - Chat with AI assistant
- `GET /api/ai/history` - Get chat history
- `DELETE /api/ai/history` - Clear chat history

## Database Models

### User
- Authentication and user management
- Roles: admin, doctor, patient

### Patient
- Personal and medical information
- Emergency contacts, medical history, allergies

### Appointment
- Links patients with doctors
- Time slot management with conflict prevention
- Status tracking

### Invoice
- Billing and payment tracking
- Itemized billing with tax calculations
- Payment status management

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Rate Limiting**: Prevents abuse with request rate limits
- **CORS**: Configured for cross-origin requests
- **Helmet**: Security headers for production
- **Input Validation**: Joi schemas for all inputs
- **Role-based Access**: Different permissions for admin, doctor, patient

## Development

### Available Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (when implemented)

### Code Quality
- Separation of concerns (Controller → Service → Model)
- Consistent error handling
- Input validation and sanitization
- Comprehensive logging

## API Response Format

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error messages"]
}
```

## Contributing

1. Follow the established container-based architecture
2. Maintain separation of concerns
3. Add proper validation for all inputs
4. Include comprehensive error handling
5. Update documentation for new features

## License

This project is licensed under the ISC License.