import express from 'express';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import Appointment from '../models/Appointment.js';
import Session from '../models/Session.js';
import { auth, requirePatient } from '../middleware/auth.js';

const router = express.Router();

// @route   PUT /api/patients/profile
// @desc    Update patient profile
// @access  Private (Patient only)
router.put('/profile', auth, requirePatient, [
  body('dateOfBirth').optional().isISO8601(),
  body('gender').optional().isIn(['male', 'female', 'other']),
  body('emergencyContact.name').optional().trim(),
  body('emergencyContact.phone').optional().trim(),
  body('emergencyContact.relationship').optional().trim(),
  body('medicalHistory').optional().isArray(),
  body('allergies').optional().isArray(),
  body('currentMedications').optional().isArray()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const {
      dateOfBirth,
      gender,
      emergencyContact,
      medicalHistory,
      allergies,
      currentMedications
    } = req.body;

    const updateFields = {};
    if (dateOfBirth) updateFields['patientProfile.dateOfBirth'] = new Date(dateOfBirth);
    if (gender) updateFields['patientProfile.gender'] = gender;
    if (emergencyContact) updateFields['patientProfile.emergencyContact'] = emergencyContact;
    if (medicalHistory) updateFields['patientProfile.medicalHistory'] = medicalHistory;
    if (allergies) updateFields['patientProfile.allergies'] = allergies;
    if (currentMedications) updateFields['patientProfile.currentMedications'] = currentMedications;

    const patient = await User.findByIdAndUpdate(
      req.user._id,
      updateFields,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      message: 'Profile updated successfully',
      patient
    });

  } catch (error) {
    console.error('Update patient profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/patients/appointments
// @desc    Get patient's appointments
// @access  Private (Patient only)
router.get('/appointments', auth, requirePatient, async (req, res) => {
  try {
    const { status, upcoming } = req.query;
    let filter = { patient: req.user._id };

    if (status) filter.status = status;
    if (upcoming === 'true') {
      filter.date = { $gte: new Date() };
      filter.status = { $in: ['pending', 'confirmed'] };
    }

    const appointments = await Appointment.find(filter)
      .populate('doctor', 'firstName lastName doctorProfile')
      .sort({ date: 1, startTime: 1 });

    res.json(appointments);

  } catch (error) {
    console.error('Get patient appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/patients/sessions
// @desc    Get patient's session history
// @access  Private (Patient only)
router.get('/sessions', auth, requirePatient, async (req, res) => {
  try {
    const sessions = await Session.find({ patient: req.user._id })
      .populate('doctor', 'firstName lastName doctorProfile')
      .populate('appointment')
      .sort({ date: -1 });

    res.json(sessions);

  } catch (error) {
    console.error('Get patient sessions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/patients/doctors
// @desc    Get list of available doctors
// @access  Private (Patient only)
router.get('/doctors', auth, requirePatient, async (req, res) => {
  try {
    const { specialization } = req.query;
    let filter = { 
      role: 'doctor', 
      isApproved: true, 
      isActive: true 
    };

    if (specialization) {
      filter['doctorProfile.specialization'] = { $regex: specialization, $options: 'i' };
    }

    const doctors = await User.find(filter)
      .select('firstName lastName doctorProfile')
      .sort({ firstName: 1 });

    res.json(doctors);

  } catch (error) {
    console.error('Get doctors error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/patients/medical-history
// @desc    Get patient's medical history summary
// @access  Private (Patient only)
router.get('/medical-history', auth, requirePatient, async (req, res) => {
  try {
    const patient = await User.findById(req.user._id)
      .select('patientProfile');

    const sessions = await Session.find({ patient: req.user._id })
      .populate('doctor', 'firstName lastName')
      .sort({ date: -1 })
      .limit(10);

    const appointments = await Appointment.find({ 
      patient: req.user._id,
      status: 'completed'
    })
    .populate('doctor', 'firstName lastName')
    .sort({ date: -1 })
    .limit(5);

    const medicalHistory = {
      profile: patient.patientProfile,
      recentSessions: sessions,
      recentAppointments: appointments,
      totalSessions: await Session.countDocuments({ patient: req.user._id }),
      totalAppointments: await Appointment.countDocuments({ patient: req.user._id })
    };

    res.json(medicalHistory);

  } catch (error) {
    console.error('Get medical history error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/patients/add-medical-condition
// @desc    Add medical condition to patient history
// @access  Private (Patient only)
router.post('/add-medical-condition', auth, requirePatient, [
  body('condition').trim().notEmpty(),
  body('diagnosedDate').isISO8601(),
  body('isActive').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const { condition, diagnosedDate, isActive = true } = req.body;

    const patient = await User.findById(req.user._id);
    if (!patient.patientProfile) {
      patient.patientProfile = {};
    }
    if (!patient.patientProfile.medicalHistory) {
      patient.patientProfile.medicalHistory = [];
    }

    patient.patientProfile.medicalHistory.push({
      condition,
      diagnosedDate: new Date(diagnosedDate),
      isActive
    });

    await patient.save();

    res.json({
      message: 'Medical condition added successfully',
      medicalHistory: patient.patientProfile.medicalHistory
    });

  } catch (error) {
    console.error('Add medical condition error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/patients/add-allergy
// @desc    Add allergy to patient profile
// @access  Private (Patient only)
router.post('/add-allergy', auth, requirePatient, [
  body('allergy').trim().notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const { allergy } = req.body;

    const patient = await User.findById(req.user._id);
    if (!patient.patientProfile) {
      patient.patientProfile = {};
    }
    if (!patient.patientProfile.allergies) {
      patient.patientProfile.allergies = [];
    }

    if (!patient.patientProfile.allergies.includes(allergy)) {
      patient.patientProfile.allergies.push(allergy);
      await patient.save();
    }

    res.json({
      message: 'Allergy added successfully',
      allergies: patient.patientProfile.allergies
    });

  } catch (error) {
    console.error('Add allergy error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/patients/add-medication
// @desc    Add current medication to patient profile
// @access  Private (Patient only)
router.post('/add-medication', auth, requirePatient, [
  body('name').trim().notEmpty(),
  body('dosage').trim().notEmpty(),
  body('frequency').trim().notEmpty(),
  body('instructions').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const { name, dosage, frequency, instructions } = req.body;

    const patient = await User.findById(req.user._id);
    if (!patient.patientProfile) {
      patient.patientProfile = {};
    }
    if (!patient.patientProfile.currentMedications) {
      patient.patientProfile.currentMedications = [];
    }

    patient.patientProfile.currentMedications.push({
      name,
      dosage,
      frequency,
      instructions
    });

    await patient.save();

    res.json({
      message: 'Medication added successfully',
      currentMedications: patient.patientProfile.currentMedications
    });

  } catch (error) {
    console.error('Add medication error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router; 