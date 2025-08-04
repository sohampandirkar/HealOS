import express from 'express';
import { body, validationResult } from 'express-validator';
import Session from '../models/Session.js';
import Appointment from '../models/Appointment.js';
import { auth, requireDoctor, requirePatient } from '../middleware/auth.js';

const router = express.Router();

// @route   POST /api/sessions
// @desc    Create a new session (doctor writes notes)
// @access  Private (Doctor only)
router.post('/', auth, requireDoctor, [
  body('appointmentId').isMongoId(),
  body('symptoms').optional().trim().isLength({ max: 1000 }),
  body('diagnosis').optional().trim().isLength({ max: 1000 }),
  body('treatment').optional().trim().isLength({ max: 1000 }),
  body('prescription').optional().isArray(),
  body('prescription.*.medicine').optional().trim(),
  body('prescription.*.dosage').optional().trim(),
  body('prescription.*.frequency').optional().trim(),
  body('prescription.*.duration').optional().trim(),
  body('prescription.*.instructions').optional().trim(),
  body('vitalSigns').optional().isObject(),
  body('followUpDate').optional().isISO8601(),
  body('followUpNotes').optional().trim().isLength({ max: 500 })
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
      appointmentId,
      symptoms,
      diagnosis,
      treatment,
      prescription,
      vitalSigns,
      followUpDate,
      followUpNotes
    } = req.body;

    // Check if appointment exists and belongs to this doctor
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Check if session already exists for this appointment
    const existingSession = await Session.findOne({ appointment: appointmentId });
    if (existingSession) {
      return res.status(400).json({ message: 'Session already exists for this appointment' });
    }

    // Create session
    const session = new Session({
      appointment: appointmentId,
      doctor: req.user._id,
      patient: appointment.patient,
      symptoms,
      diagnosis,
      treatment,
      prescription: prescription || [],
      vitalSigns,
      followUpDate: followUpDate ? new Date(followUpDate) : null,
      followUpNotes,
      isCompleted: true
    });

    await session.save();

    // Update appointment status to completed
    appointment.status = 'completed';
    await appointment.save();

    // Populate related data
    await session.populate('appointment');
    await session.populate('patient', 'firstName lastName');
    await session.populate('doctor', 'firstName lastName');

    res.status(201).json({
      message: 'Session notes created successfully',
      session
    });

  } catch (error) {
    console.error('Create session error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/sessions
// @desc    Get sessions (filtered by user role)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { patientId, appointmentId } = req.query;
    let filter = {};

    // Set filter based on user role
    if (req.user.role === 'doctor') {
      filter.doctor = req.user._id;
    } else if (req.user.role === 'patient') {
      filter.patient = req.user._id;
    }

    // Add additional filters
    if (patientId && req.user.role === 'doctor') {
      filter.patient = patientId;
    }

    if (appointmentId) {
      filter.appointment = appointmentId;
    }

    const sessions = await Session.find(filter)
      .populate('appointment')
      .populate('patient', 'firstName lastName')
      .populate('doctor', 'firstName lastName')
      .sort({ date: -1 });

    res.json(sessions);

  } catch (error) {
    console.error('Get sessions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/sessions/:id
// @desc    Get session by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const session = await Session.findById(req.params.id)
      .populate('appointment')
      .populate('patient', 'firstName lastName')
      .populate('doctor', 'firstName lastName');

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Check if user has access to this session
    const hasAccess = req.user.role === 'admin' || 
                     session.doctor._id.toString() === req.user._id.toString() ||
                     session.patient._id.toString() === req.user._id.toString();

    if (!hasAccess) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(session);

  } catch (error) {
    console.error('Get session error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/sessions/:id
// @desc    Update session notes
// @access  Private (Doctor only)
router.put('/:id', auth, requireDoctor, [
  body('symptoms').optional().trim().isLength({ max: 1000 }),
  body('diagnosis').optional().trim().isLength({ max: 1000 }),
  body('treatment').optional().trim().isLength({ max: 1000 }),
  body('prescription').optional().isArray(),
  body('vitalSigns').optional().isObject(),
  body('followUpDate').optional().isISO8601(),
  body('followUpNotes').optional().trim().isLength({ max: 500 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Check if doctor owns this session
    if (session.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const {
      symptoms,
      diagnosis,
      treatment,
      prescription,
      vitalSigns,
      followUpDate,
      followUpNotes
    } = req.body;

    // Update fields
    if (symptoms !== undefined) session.symptoms = symptoms;
    if (diagnosis !== undefined) session.diagnosis = diagnosis;
    if (treatment !== undefined) session.treatment = treatment;
    if (prescription !== undefined) session.prescription = prescription;
    if (vitalSigns !== undefined) session.vitalSigns = vitalSigns;
    if (followUpDate !== undefined) session.followUpDate = followUpDate ? new Date(followUpDate) : null;
    if (followUpNotes !== undefined) session.followUpNotes = followUpNotes;

    await session.save();

    // Populate related data
    await session.populate('appointment');
    await session.populate('patient', 'firstName lastName');
    await session.populate('doctor', 'firstName lastName');

    res.json({
      message: 'Session updated successfully',
      session
    });

  } catch (error) {
    console.error('Update session error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/sessions/patient/:patientId
// @desc    Get sessions for a specific patient
// @access  Private (Doctor only)
router.get('/patient/:patientId', auth, requireDoctor, async (req, res) => {
  try {
    const { patientId } = req.params;

    const sessions = await Session.find({
      doctor: req.user._id,
      patient: patientId
    })
    .populate('appointment')
    .populate('patient', 'firstName lastName')
    .sort({ date: -1 });

    res.json(sessions);

  } catch (error) {
    console.error('Get patient sessions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/sessions/appointment/:appointmentId
// @desc    Get session for a specific appointment
// @access  Private
router.get('/appointment/:appointmentId', auth, async (req, res) => {
  try {
    const { appointmentId } = req.params;

    const session = await Session.findOne({ appointment: appointmentId })
      .populate('appointment')
      .populate('patient', 'firstName lastName')
      .populate('doctor', 'firstName lastName');

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Check if user has access
    const hasAccess = req.user.role === 'admin' || 
                     session.doctor._id.toString() === req.user._id.toString() ||
                     session.patient._id.toString() === req.user._id.toString();

    if (!hasAccess) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(session);

  } catch (error) {
    console.error('Get appointment session error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router; 