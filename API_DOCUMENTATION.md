# HealOS API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Authentication

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "doctor|patient",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "doctor",
    "isApproved": false
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "doctor",
    "isApproved": true,
    "fullName": "John Doe"
  }
}
```

#### Get Current User Profile
```http
GET /auth/me
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Smith",
  "phone": "+1234567890"
}
```

#### Change Password
```http
POST /auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

### Doctors

#### Get All Doctors (Public)
```http
GET /doctors
```

**Response:**
```json
[
  {
    "_id": "doctor-id",
    "firstName": "Dr. John",
    "lastName": "Smith",
    "doctorProfile": {
      "photo": "/uploads/doctor-photo.jpg",
      "qualifications": ["MBBS", "MD"],
      "bio": "Experienced cardiologist...",
      "specialization": "Cardiology",
      "experience": 10,
      "accentColor": "#3B82F6",
      "consultationFee": 150
    }
  }
]
```

#### Get Doctor Profile (Public)
```http
GET /doctors/:id
```

#### Update Doctor Profile
```http
PUT /doctors/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "qualifications": ["MBBS", "MD Cardiology"],
  "bio": "Experienced cardiologist with 10+ years of practice",
  "specialization": "Cardiology",
  "experience": 10,
  "accentColor": "#3B82F6",
  "consultationFee": 150,
  "socialLinks": {
    "website": "https://doctor.com",
    "linkedin": "https://linkedin.com/in/doctor",
    "twitter": "https://twitter.com/doctor"
  }
}
```

#### Upload Doctor Photo
```http
POST /doctors/upload-photo
Authorization: Bearer <token>
Content-Type: multipart/form-data

photo: <file>
```

#### Update Available Slots
```http
PUT /doctors/slots
Authorization: Bearer <token>
Content-Type: application/json

{
  "availableSlots": [
    {
      "day": "monday",
      "startTime": "09:00",
      "endTime": "17:00",
      "isAvailable": true
    },
    {
      "day": "tuesday",
      "startTime": "09:00",
      "endTime": "17:00",
      "isAvailable": true
    }
  ]
}
```

#### Get Doctor's Appointments
```http
GET /doctors/appointments?status=confirmed&date=2024-01-15
Authorization: Bearer <token>
```

#### Get Doctor's Patients
```http
GET /doctors/patients
Authorization: Bearer <token>
```

#### Get Doctor's Sessions
```http
GET /doctors/sessions?patientId=patient-id
Authorization: Bearer <token>
```

### Appointments

#### Book Appointment
```http
POST /appointments
Authorization: Bearer <token>
Content-Type: application/json

{
  "doctorId": "doctor-id",
  "date": "2024-01-15",
  "startTime": "10:00",
  "endTime": "10:30",
  "appointmentType": "consultation",
  "reason": "Regular checkup"
}
```

#### Get Appointments
```http
GET /appointments?status=confirmed&upcoming=true
Authorization: Bearer <token>
```

#### Get Appointment by ID
```http
GET /appointments/:id
Authorization: Bearer <token>
```

#### Update Appointment Status
```http
PUT /appointments/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "confirmed"
}
```

#### Cancel Appointment
```http
DELETE /appointments/:id
Authorization: Bearer <token>
```

#### Get Available Slots
```http
GET /appointments/available-slots/:doctorId?date=2024-01-15
```

**Response:**
```json
{
  "availableSlots": [
    {
      "startTime": "09:00",
      "endTime": "09:30"
    },
    {
      "startTime": "09:30",
      "endTime": "10:00"
    }
  ]
}
```

### Sessions (Doctor Notes)

#### Create Session Notes
```http
POST /sessions
Authorization: Bearer <token>
Content-Type: application/json

{
  "appointmentId": "appointment-id",
  "symptoms": "Patient complains of chest pain and shortness of breath",
  "diagnosis": "Angina pectoris",
  "treatment": "Prescribed nitroglycerin and lifestyle modifications",
  "prescription": [
    {
      "medicine": "Nitroglycerin",
      "dosage": "0.4mg",
      "frequency": "As needed",
      "duration": "30 days",
      "instructions": "Take sublingually when chest pain occurs"
    }
  ],
  "vitalSigns": {
    "bloodPressure": "140/90",
    "heartRate": "85",
    "temperature": "98.6",
    "weight": "75kg",
    "height": "170cm"
  },
  "followUpDate": "2024-02-15",
  "followUpNotes": "Schedule follow-up in 4 weeks"
}
```

#### Get Sessions
```http
GET /sessions?patientId=patient-id
Authorization: Bearer <token>
```

#### Get Session by ID
```http
GET /sessions/:id
Authorization: Bearer <token>
```

#### Update Session Notes
```http
PUT /sessions/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "symptoms": "Updated symptoms...",
  "diagnosis": "Updated diagnosis...",
  "treatment": "Updated treatment..."
}
```

#### Get Sessions for Patient
```http
GET /sessions/patient/:patientId
Authorization: Bearer <token>
```

#### Get Session for Appointment
```http
GET /sessions/appointment/:appointmentId
Authorization: Bearer <token>
```

### Patients

#### Update Patient Profile
```http
PUT /patients/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "dateOfBirth": "1990-01-01",
  "gender": "male",
  "emergencyContact": {
    "name": "Emergency Contact",
    "phone": "+1234567890",
    "relationship": "Spouse"
  },
  "medicalHistory": [
    {
      "condition": "Hypertension",
      "diagnosedDate": "2020-01-01",
      "isActive": true
    }
  ],
  "allergies": ["Penicillin", "Sulfa drugs"],
  "currentMedications": [
    {
      "name": "Lisinopril",
      "dosage": "10mg",
      "frequency": "Once daily"
    }
  ]
}
```

#### Get Patient's Appointments
```http
GET /patients/appointments?status=confirmed&upcoming=true
Authorization: Bearer <token>
```

#### Get Patient's Sessions
```http
GET /patients/sessions
Authorization: Bearer <token>
```

#### Get Available Doctors
```http
GET /patients/doctors?specialization=Cardiology
Authorization: Bearer <token>
```

#### Get Medical History
```http
GET /patients/medical-history
Authorization: Bearer <token>
```

#### Add Medical Condition
```http
POST /patients/add-medical-condition
Authorization: Bearer <token>
Content-Type: application/json

{
  "condition": "Diabetes Type 2",
  "diagnosedDate": "2023-01-01",
  "isActive": true
}
```

#### Add Allergy
```http
POST /patients/add-allergy
Authorization: Bearer <token>
Content-Type: application/json

{
  "allergy": "Peanuts"
}
```

#### Add Medication
```http
POST /patients/add-medication
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Metformin",
  "dosage": "500mg",
  "frequency": "Twice daily",
  "instructions": "Take with meals"
}
```

### Admin

#### Get All Users
```http
GET /admin/users?role=doctor&status=active&approved=true
Authorization: Bearer <token>
```

#### Get Pending Doctors
```http
GET /admin/doctors/pending
Authorization: Bearer <token>
```

#### Approve Doctor
```http
PUT /admin/users/:id/approve
Authorization: Bearer <token>
```

#### Update User Status
```http
PUT /admin/users/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "isActive": true
}
```

#### Delete User
```http
DELETE /admin/users/:id
Authorization: Bearer <token>
```

#### Get Admin Dashboard
```http
GET /admin/dashboard
Authorization: Bearer <token>
```

#### Get All Appointments (Admin)
```http
GET /admin/appointments?status=confirmed&date=2024-01-15
Authorization: Bearer <token>
```

#### Get All Sessions (Admin)
```http
GET /admin/sessions?doctorId=doctor-id&patientId=patient-id
Authorization: Bearer <token>
```

#### Update User Profile (Admin)
```http
PUT /admin/users/:id/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Smith",
  "email": "john@example.com",
  "phone": "+1234567890"
}
```

## Error Responses

### Validation Error
```json
{
  "message": "Validation failed",
  "errors": [
    {
      "type": "field",
      "value": "invalid-email",
      "msg": "Invalid email format",
      "path": "email",
      "location": "body"
    }
  ]
}
```

### Authentication Error
```json
{
  "message": "No token, authorization denied"
}
```

### Not Found Error
```json
{
  "message": "Doctor not found"
}
```

### Server Error
```json
{
  "message": "Server error"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

Currently, there are no rate limits implemented. Consider implementing rate limiting for production use.

## File Upload

- Maximum file size: 5MB
- Supported formats: Images (JPEG, PNG, GIF, etc.)
- Upload path: `/uploads/`

## Pagination

For endpoints that return lists, pagination can be implemented by adding query parameters:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

Example:
```http
GET /doctors?page=1&limit=20
``` 