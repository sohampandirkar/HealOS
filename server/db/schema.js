import { pgTable, text, timestamp, integer, boolean, json, uuid } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users table
export const users = pgTable('users', {
  id: text('id').primaryKey(), // Clerk user ID
  email: text('email').notNull().unique(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  role: text('role').notNull().default('patient'), // 'doctor', 'patient', 'admin'
  phone: text('phone'),
  dateOfBirth: timestamp('date_of_birth'),
  gender: text('gender'),
  address: text('address'),
  emergencyContact: text('emergency_contact'),
  emergencyPhone: text('emergency_phone'),
  
  // Doctor-specific fields
  specialization: text('specialization'),
  qualifications: text('qualifications'),
  experience: integer('experience'),
  bio: text('bio'),
  profilePhoto: text('profile_photo'),
  accentColor: text('accent_color').default('#3B82F6'),
  socialLinks: json('social_links'),
  isApproved: boolean('is_approved').default(false),
  
  // Patient-specific fields
  medicalHistory: json('medical_history'),
  allergies: json('allergies'),
  medications: json('medications'),
  
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Appointments table
export const appointments = pgTable('appointments', {
  id: uuid('id').primaryKey().defaultRandom(),
  doctorId: text('doctor_id').notNull().references(() => users.id),
  patientId: text('patient_id').notNull().references(() => users.id),
  appointmentDate: timestamp('appointment_date').notNull(),
  startTime: text('start_time').notNull(),
  endTime: text('end_time').notNull(),
  status: text('status').notNull().default('pending'), // 'pending', 'confirmed', 'cancelled', 'completed'
  reason: text('reason'),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Sessions table (doctor's notes)
export const sessions = pgTable('sessions', {
  id: uuid('id').primaryKey().defaultRandom(),
  appointmentId: uuid('appointment_id').notNull().references(() => appointments.id),
  doctorId: text('doctor_id').notNull().references(() => users.id),
  patientId: text('patient_id').notNull().references(() => users.id),
  symptoms: text('symptoms'),
  diagnosis: text('diagnosis'),
  treatment: text('treatment'),
  prescription: text('prescription'),
  followUpDate: timestamp('follow_up_date'),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Available slots table
export const availableSlots = pgTable('available_slots', {
  id: uuid('id').primaryKey().defaultRandom(),
  doctorId: text('doctor_id').notNull().references(() => users.id),
  date: timestamp('date').notNull(),
  startTime: text('start_time').notNull(),
  endTime: text('end_time').notNull(),
  isAvailable: boolean('is_available').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  doctorAppointments: many(appointments, { relationName: 'doctor' }),
  patientAppointments: many(appointments, { relationName: 'patient' }),
  doctorSessions: many(sessions, { relationName: 'doctor' }),
  patientSessions: many(sessions, { relationName: 'patient' }),
  availableSlots: many(availableSlots),
}));

export const appointmentsRelations = relations(appointments, ({ one, many }) => ({
  doctor: one(users, {
    fields: [appointments.doctorId],
    references: [users.id],
    relationName: 'doctor',
  }),
  patient: one(users, {
    fields: [appointments.patientId],
    references: [users.id],
    relationName: 'patient',
  }),
  sessions: many(sessions),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  appointment: one(appointments, {
    fields: [sessions.appointmentId],
    references: [appointments.id],
  }),
  doctor: one(users, {
    fields: [sessions.doctorId],
    references: [users.id],
    relationName: 'doctor',
  }),
  patient: one(users, {
    fields: [sessions.patientId],
    references: [users.id],
    relationName: 'patient',
  }),
}));

export const availableSlotsRelations = relations(availableSlots, ({ one }) => ({
  doctor: one(users, {
    fields: [availableSlots.doctorId],
    references: [users.id],
  }),
})); 