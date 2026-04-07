// Constants for the application
export const ROLES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  PATIENT: 'patient',
} as const;

export const APPOINTMENT_STATUS = {
  SCHEDULED: 'scheduled',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  OVERDUE: 'overdue',
} as const;

export const BLOOD_TYPES = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

export const SPECIALIZATIONS = [
  'Cardiology',
  'Dermatology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'General Medicine',
];

export const GENDERS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  LOGOUT: '/auth/logout',
  PROFILE: '/auth/profile',

  // Patients
  PATIENTS: '/patients',
  GET_PATIENT: (id: string) => `/patients/${id}`,
  CREATE_PATIENT: '/patients',
  UPDATE_PATIENT: (id: string) => `/patients/${id}`,
  DELETE_PATIENT: (id: string) => `/patients/${id}`,

  // Appointments
  APPOINTMENTS: '/appointments',
  GET_APPOINTMENT: (id: string) => `/appointments/${id}`,
  BOOK_APPOINTMENT: '/appointments',
  UPDATE_APPOINTMENT: (id: string) => `/appointments/${id}`,
  CANCEL_APPOINTMENT: (id: string) => `/appointments/${id}/cancel`,

  // Doctors
  DOCTORS: '/doctors',
  DOCTOR_AVAILABILITY: (doctorId: string) => `/doctors/${doctorId}/availability`,

  // Billing
  INVOICES: '/invoices',
  GET_INVOICE: (id: string) => `/invoices/${id}`,
  GENERATE_INVOICE: '/invoices/generate',

  // Dashboard
  DASHBOARD_STATS: '/dashboard/stats',

  // AI Assistant
  AI_CHAT: '/ai/chat',
} as const;
