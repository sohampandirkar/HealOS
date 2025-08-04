import express from 'express';
import { body, validationResult } from 'express-validator';
import Appointment from '../models/Appointment.js';
import User from '../models/User.js';
import { auth, requireDoctor, requirePatient } from '../middleware/auth.js';

const router = express.Router();

// @route   POST /api/appointments
// @desc    Book a new appointment
// @access  Private (Patient only)
router.post('/', auth, requirePatient, [
  body('doctorId').isMongoId(),
  body('date').isISO8601(),
  body('startTime').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
  body('endTime').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
  body('appointmentType').optional().isIn(['consultation', 'follow-up', 'emergency', 'routine']),
  body('reason').optional().trim().isLength({ max: 500 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const { doctorId, date, startTime, endTime, appointmentType, reason } = req.body;

    // Check if doctor exists and is approved
    const doctor = await User.findOne({ 
      _id: doctorId, 
      role: 'doctor', 
      isApproved: true, 
      isActive: true 
    });

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found or not available' });
    }

    // Check if the requested time slot is available
    const appointmentDate = new Date(date);
    const dayOfWeek = appointmentDate.toLocaleDateString('en-US', { weekday: 'lowercase' });
    
    const doctorSlot = doctor.doctorProfile?.availableSlots?.find(
      slot => slot.day === dayOfWeek && slot.isAvailable
    );

    if (!doctorSlot) {
      return res.status(400).json({ message: 'Doctor is not available on this day' });
    }

    // Check if time slot is within doctor's available hours
    const requestedStart = new Date(`2000-01-01T${startTime}`);
    const requestedEnd = new Date(`2000-01-01T${endTime}`);
    const slotStart = new Date(`2000-01-01T${doctorSlot.startTime}`);
    const slotEnd = new Date(`2000-01-01T${doctorSlot.endTime}`);

    if (requestedStart < slotStart || requestedEnd > slotEnd) {
      return res.status(400).json({ 
        message: 'Requested time is outside doctor\'s available hours' 
      });
    }

    // Check for conflicts
    const conflictingAppointment = await Appointment.findOne({
      doctor: doctorId,
      date: appointmentDate,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          startTime: { $lt: endTime },
          endTime: { $gt: startTime }
        }
      ]
    });

    if (conflictingAppointment) {
      return res.status(400).json({ 
        message: 'This time slot is already booked' 
      });
    }

    // Create appointment
    const appointment = new Appointment({
      doctor: doctorId,
      patient: req.user._id,
      date: appointmentDate,
      startTime,
      endTime,
      appointmentType: appointmentType || 'consultation',
      reason,
      consultationFee: doctor.doctorProfile?.consultationFee || 0
    });

    await appointment.save();

    // Populate doctor and patient info
    await appointment.populate('doctor', 'firstName lastName doctorProfile');
    await appointment.populate('patient', 'firstName lastName');

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment
    });

  } catch (error) {
    console.error('Book appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/appointments
// @desc    Get appointments (filtered by user role)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { status, date, upcoming } = req.query;
    let filter = {};

    // Set filter based on user role
    if (req.user.role === 'doctor') {
      filter.doctor = req.user._id;
    } else if (req.user.role === 'patient') {
      filter.patient = req.user._id;
    }

    // Add status filter
    if (status) {
      filter.status = status;
    }

    // Add date filter
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      filter.date = { $gte: startDate, $lt: endDate };
    }

    // Add upcoming filter
    if (upcoming === 'true') {
      filter.date = { $gte: new Date() };
      filter.status = { $in: ['pending', 'confirmed'] };
    }

    const appointments = await Appointment.find(filter)
      .populate('doctor', 'firstName lastName doctorProfile')
      .populate('patient', 'firstName lastName')
      .sort({ date: 1, startTime: 1 });

    res.json(appointments);

  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/appointments/:id
// @desc    Get appointment by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('doctor', 'firstName lastName doctorProfile')
      .populate('patient', 'firstName lastName');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check if user has access to this appointment
    if (req.user.role !== 'admin' && 
        appointment.doctor._id.toString() !== req.user._id.toString() && 
        appointment.patient._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(appointment);

  } catch (error) {
    console.error('Get appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/appointments/:id/status
// @desc    Update appointment status
// @access  Private (Doctor only)
router.put('/:id/status', auth, requireDoctor, [
  body('status').isIn(['pending', 'confirmed', 'cancelled', 'completed', 'no-show'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const { status } = req.body;

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check if doctor owns this appointment
    if (appointment.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    appointment.status = status;
    await appointment.save();

    await appointment.populate('doctor', 'firstName lastName');
    await appointment.populate('patient', 'firstName lastName');

    res.json({
      message: 'Appointment status updated successfully',
      appointment
    });

  } catch (error) {
    console.error('Update appointment status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/appointments/:id
// @desc    Cancel appointment
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check if user can cancel this appointment
    const canCancel = req.user.role === 'admin' || 
                     appointment.doctor.toString() === req.user._id.toString() ||
                     appointment.patient.toString() === req.user._id.toString();

    if (!canCancel) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Only allow cancellation if appointment is pending or confirmed
    if (!['pending', 'confirmed'].includes(appointment.status)) {
      return res.status(400).json({ 
        message: 'Cannot cancel appointment in current status' 
      });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    res.json({ message: 'Appointment cancelled successfully' });

  } catch (error) {
    console.error('Cancel appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/appointments/available-slots/:doctorId
// @desc    Get available slots for a doctor
// @access  Public
router.get('/available-slots/:doctorId', async (req, res) => {
  try {
    const { date } = req.query;
    const { doctorId } = req.params;

    if (!date) {
      return res.status(400).json({ message: 'Date is required' });
    }

    const appointmentDate = new Date(date);
    const dayOfWeek = appointmentDate.toLocaleDateString('en-US', { weekday: 'lowercase' });

    const doctor = await User.findOne({ 
      _id: doctorId, 
      role: 'doctor', 
      isApproved: true, 
      isActive: true 
    });

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    const doctorSlot = doctor.doctorProfile?.availableSlots?.find(
      slot => slot.day === dayOfWeek && slot.isAvailable
    );

    if (!doctorSlot) {
      return res.json({ availableSlots: [] });
    }

    // Get booked appointments for this date
    const bookedAppointments = await Appointment.find({
      doctor: doctorId,
      date: appointmentDate,
      status: { $in: ['pending', 'confirmed'] }
    });

    // Generate available time slots
    const availableSlots = [];
    const startTime = new Date(`2000-01-01T${doctorSlot.startTime}`);
    const endTime = new Date(`2000-01-01T${doctorSlot.endTime}`);
    const slotDuration = 30; // 30 minutes per slot

    for (let time = new Date(startTime); time < endTime; time.setMinutes(time.getMinutes() + slotDuration)) {
      const slotStart = time.toTimeString().slice(0, 5);
      const slotEnd = new Date(time.getTime() + slotDuration * 60000).toTimeString().slice(0, 5);

      // Check if slot is booked
      const isBooked = bookedAppointments.some(appointment => 
        appointment.startTime < slotEnd && appointment.endTime > slotStart
      );

      if (!isBooked) {
        availableSlots.push({
          startTime: slotStart,
          endTime: slotEnd
        });
      }
    }

    res.json({ availableSlots });

  } catch (error) {
    console.error('Get available slots error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router; 