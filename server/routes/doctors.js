import express from 'express';
import multer from 'multer';
import { body, validationResult } from 'express-validator';
import { db } from '../db/index.js';
import { users, appointments, sessions, availableSlots } from '../db/schema.js';
import { eq, and, desc, asc } from 'drizzle-orm';
import { requireAuth, requireDoctor } from '../middleware/clerk.js';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'doctor-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// @route   GET /api/doctors
// @desc    Get all approved doctors
// @access  Public
router.get('/', async (req, res) => {
  try {
    const doctors = await db.select({
      id: users.id,
      firstName: users.firstName,
      lastName: users.lastName,
      specialization: users.specialization,
      qualifications: users.qualifications,
      bio: users.bio,
      profilePhoto: users.profilePhoto,
      accentColor: users.accentColor,
      experience: users.experience
    })
    .from(users)
    .where(and(
      eq(users.role, 'doctor'),
      eq(users.isApproved, true)
    ))
    .orderBy(asc(users.firstName));

    res.json({
      success: true,
      doctors
    });
  } catch (error) {
    console.error('Get doctors error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/doctors/:id
// @desc    Get doctor profile by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const doctor = await db.select()
      .from(users)
      .where(and(
        eq(users.id, req.params.id),
        eq(users.role, 'doctor'),
        eq(users.isApproved, true)
      ));

    if (doctor.length === 0) {
      return res.status(404).json({ 
        success: false,
        message: 'Doctor not found' 
      });
    }

    res.json({
      success: true,
      doctor: doctor[0]
    });
  } catch (error) {
    console.error('Get doctor error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   PUT /api/doctors/profile
// @desc    Update doctor profile
// @access  Private (Doctor only)
router.put('/profile', requireAuth, requireDoctor, [
  body('qualifications').optional().trim(),
  body('bio').optional().isLength({ max: 1000 }),
  body('specialization').optional().trim(),
  body('experience').optional().isInt({ min: 0 }),
  body('accentColor').optional().matches(/^#[0-9A-F]{6}$/i),
  body('socialLinks').optional().isObject()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false,
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const {
      qualifications,
      bio,
      specialization,
      experience,
      accentColor,
      socialLinks
    } = req.body;

    const updateFields = {};
    if (qualifications !== undefined) updateFields.qualifications = qualifications;
    if (bio !== undefined) updateFields.bio = bio;
    if (specialization !== undefined) updateFields.specialization = specialization;
    if (experience !== undefined) updateFields.experience = experience;
    if (accentColor !== undefined) updateFields.accentColor = accentColor;
    if (socialLinks !== undefined) updateFields.socialLinks = socialLinks;
    updateFields.updatedAt = new Date();

    await db.update(users)
      .set(updateFields)
      .where(eq(users.id, req.user.id));

    const updatedDoctor = await db.select()
      .from(users)
      .where(eq(users.id, req.user.id));

    res.json({
      success: true,
      message: 'Profile updated successfully',
      doctor: updatedDoctor[0]
    });

  } catch (error) {
    console.error('Update doctor profile error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   POST /api/doctors/upload-photo
// @desc    Upload doctor profile photo
// @access  Private (Doctor only)
router.post('/upload-photo', requireAuth, requireDoctor, upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false,
        message: 'No file uploaded' 
      });
    }

    const photoUrl = `/uploads/${req.file.filename}`;
    
    await db.update(users)
      .set({
        profilePhoto: photoUrl,
        updatedAt: new Date()
      })
      .where(eq(users.id, req.user.id));

    res.json({
      success: true,
      message: 'Photo uploaded successfully',
      photoUrl
    });

  } catch (error) {
    console.error('Upload photo error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   POST /api/doctors/slots
// @desc    Add doctor's available slots
// @access  Private (Doctor only)
router.post('/slots', requireAuth, requireDoctor, [
  body('date').isISO8601(),
  body('startTime').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
  body('endTime').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
  body('isAvailable').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false,
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const { date, startTime, endTime, isAvailable = true } = req.body;

    // Validate time slots
    const start = new Date(`2000-01-01T${startTime}`);
    const end = new Date(`2000-01-01T${endTime}`);
    if (start >= end) {
      return res.status(400).json({ 
        success: false,
        message: 'End time must be after start time' 
      });
    }

    await db.insert(availableSlots).values({
      doctorId: req.user.id,
      date: new Date(date),
      startTime,
      endTime,
      isAvailable
    });

    res.json({ 
      success: true,
      message: 'Available slot added successfully' 
    });

  } catch (error) {
    console.error('Add slot error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/doctors/appointments
// @desc    Get doctor's appointments
// @access  Private (Doctor only)
router.get('/appointments', requireAuth, requireDoctor, async (req, res) => {
  try {
    const { status, date } = req.query;
    let query = db.select({
      id: appointments.id,
      appointmentDate: appointments.appointmentDate,
      startTime: appointments.startTime,
      endTime: appointments.endTime,
      status: appointments.status,
      reason: appointments.reason,
      notes: appointments.notes,
      patientId: appointments.patientId,
      patientFirstName: users.firstName,
      patientLastName: users.lastName,
      patientEmail: users.email
    })
    .from(appointments)
    .innerJoin(users, eq(appointments.patientId, users.id))
    .where(eq(appointments.doctorId, req.user.id));

    if (status) {
      query = query.where(eq(appointments.status, status));
    }
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query = query.where(and(
        appointments.appointmentDate >= startDate,
        appointments.appointmentDate < endDate
      ));
    }

    const doctorAppointments = await query.orderBy(asc(appointments.appointmentDate));

    res.json({
      success: true,
      appointments: doctorAppointments
    });

  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/doctors/patients
// @desc    Get doctor's patients
// @access  Private (Doctor only)
router.get('/patients', requireAuth, requireDoctor, async (req, res) => {
  try {
    const patients = await db.select({
      id: users.id,
      firstName: users.firstName,
      lastName: users.lastName,
      email: users.email,
      phone: users.phone
    })
    .from(users)
    .innerJoin(appointments, eq(users.id, appointments.patientId))
    .where(eq(appointments.doctorId, req.user.id))
    .groupBy(users.id);

    res.json({
      success: true,
      patients
    });

  } catch (error) {
    console.error('Get patients error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/doctors/sessions
// @desc    Get doctor's sessions
// @access  Private (Doctor only)
router.get('/sessions', requireAuth, requireDoctor, async (req, res) => {
  try {
    const { patientId } = req.query;
    let query = db.select({
      id: sessions.id,
      appointmentId: sessions.appointmentId,
      symptoms: sessions.symptoms,
      diagnosis: sessions.diagnosis,
      treatment: sessions.treatment,
      prescription: sessions.prescription,
      followUpDate: sessions.followUpDate,
      notes: sessions.notes,
      createdAt: sessions.createdAt,
      patientId: sessions.patientId,
      patientFirstName: users.firstName,
      patientLastName: users.lastName
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.patientId, users.id))
    .where(eq(sessions.doctorId, req.user.id));

    if (patientId) {
      query = query.where(eq(sessions.patientId, patientId));
    }

    const doctorSessions = await query.orderBy(desc(sessions.createdAt));

    res.json({
      success: true,
      sessions: doctorSessions
    });

  } catch (error) {
    console.error('Get sessions error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

export default router; 