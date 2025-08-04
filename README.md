# HealOS - Healthcare Platform

A minimal, clean, customizable web platform designed for small clinics and individual practitioners. HealOS facilitates seamless appointment scheduling, personalized doctor profiles, patient records (session notes), and easy access for patients to track visits and treatment plans.

## 🚀 Features

### Doctor Features
- **Custom Profile Management**: Upload photos, add qualifications, bio, and social links
- **Accent Color Customization**: Choose from 15+ professional color themes
- **Appointment Slot Management**: Set available time slots and manage bookings
- **Session Notes**: Write comprehensive post-appointment notes with prescriptions
- **Patient History**: View and manage patient treatment records
- **Calendar Integration**: Integrated calendar view for appointment management

### Patient Features
- **Doctor Discovery**: Browse and search for available doctors
- **Appointment Booking**: Easy appointment scheduling with available slots
- **Medical History**: Track past appointments and session notes
- **Treatment Plans**: View prescriptions and follow-up instructions
- **Profile Management**: Maintain personal and medical information

### Admin Features (Optional)
- **User Management**: View and manage all users (doctors/patients)
- **Doctor Approval**: Approve new doctor registrations
- **Content Moderation**: Moderate doctor profiles and content
- **System Analytics**: Dashboard with platform statistics

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **multer** for file uploads
- **express-validator** for input validation

### Frontend (Coming Soon)
- **React.js** with modern hooks
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn package manager

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd HealOS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   Edit `.env` file with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/healos
   JWT_SECRET=your-super-secret-jwt-key
   ```

4. **Start MongoDB**
   ```bash
   # Local MongoDB
   mongod
   
   # Or use MongoDB Atlas (cloud)
   ```

5. **Run the application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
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

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Doctor Endpoints

#### Get All Doctors
```http
GET /api/doctors
```

#### Get Doctor Profile
```http
GET /api/doctors/:id
```

#### Update Doctor Profile
```http
PUT /api/doctors/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "qualifications": ["MBBS", "MD"],
  "bio": "Experienced cardiologist...",
  "specialization": "Cardiology",
  "experience": 10,
  "accentColor": "#3B82F6",
  "consultationFee": 100
}
```

### Appointment Endpoints

#### Book Appointment
```http
POST /api/appointments
Authorization: Bearer <token>
Content-Type: application/json

{
  "doctorId": "doctor_id",
  "date": "2024-01-15",
  "startTime": "10:00",
  "endTime": "10:30",
  "appointmentType": "consultation",
  "reason": "Regular checkup"
}
```

#### Get Available Slots
```http
GET /api/appointments/available-slots/:doctorId?date=2024-01-15
```

### Session Endpoints

#### Create Session Notes
```http
POST /api/sessions
Authorization: Bearer <token>
Content-Type: application/json

{
  "appointmentId": "appointment_id",
  "symptoms": "Patient complains of...",
  "diagnosis": "Diagnosed with...",
  "treatment": "Prescribed medication...",
  "prescription": [
    {
      "medicine": "Aspirin",
      "dosage": "100mg",
      "frequency": "Once daily",
      "duration": "7 days"
    }
  ]
}
```

## 🗂️ Project Structure

```
HealOS/
├── server/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Appointment.js
│   │   └── Session.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── doctors.js
│   │   ├── patients.js
│   │   ├── appointments.js
│   │   ├── sessions.js
│   │   └── admin.js
│   ├── uploads/
│   └── index.js
├── client/ (Coming Soon)
├── package.json
├── env.example
└── README.md
```

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Input Validation**: Comprehensive validation using express-validator
- **CORS Protection**: Configured CORS for cross-origin requests
- **Helmet**: Security headers for Express.js
- **Role-based Access Control**: Different permissions for doctors, patients, and admins

## 🎨 Customization

### Accent Colors
Doctors can choose from a professional color palette:
- Blue: `#3B82F6`
- Green: `#10B981`
- Purple: `#8B5CF6`
- Red: `#EF4444`
- Orange: `#F97316`
- And more...

### Profile Customization
- Profile photos
- Qualifications and experience
- Specialization and bio
- Social media links
- Consultation fees

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@healos.com or create an issue in the repository.

## 🔮 Roadmap

- [ ] React Frontend
- [ ] Real-time notifications
- [ ] Video consultations
- [ ] Payment integration
- [ ] Mobile app
- [ ] Advanced analytics
- [ ] Multi-language support

---

**HealOS** - Empowering healthcare professionals with modern, efficient tools. 