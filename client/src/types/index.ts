export interface User {
  id: string;
  email: string;
  name: string;
  role: 'doctor' | 'patient' | 'admin';
  avatar?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Doctor extends User {
  role: 'doctor';
  specialization: string;
  bio?: string;
  experience?: number;
  education?: string[];
  accentColor?: string;
  availability?: Availability[];
  rating?: number;
  totalPatients?: number;
}

export interface Patient extends User {
  role: 'patient';
  dateOfBirth?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  medicalHistory?: string[];
  allergies?: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientId: string;
  date: string;
  time: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  type: 'consultation' | 'follow-up' | 'emergency' | 'routine';
  notes?: string;
  symptoms?: string;
  diagnosis?: string;
  prescription?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Session {
  id: string;
  appointmentId: string;
  doctorId: string;
  patientId: string;
  startTime: string;
  endTime?: string;
  status: 'active' | 'completed' | 'cancelled';
  notes?: string;
  recordings?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Availability {
  id: string;
  doctorId: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'appointment' | 'session' | 'system' | 'reminder';
  isRead: boolean;
  createdAt: string;
}

export interface Theme {
  primaryColor: string;
  accentColor: string;
  isDark: boolean;
}

export type AccentColor = 
  | 'blue' | 'indigo' | 'purple' | 'pink' | 'red' 
  | 'orange' | 'yellow' | 'green' | 'teal' | 'cyan' 
  | 'mint' | 'brown' | 'gray';

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  isRequired: boolean;
  component: string;
} 