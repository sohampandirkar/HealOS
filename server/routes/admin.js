import express from 'express';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import Appointment from '../models/Appointment.js';
import Session from '../models/Session.js';
import { auth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/admin/users
// @desc    Get all users (admin only)
// @access  Private (Admin only)
router.get('/users', auth, requireAdmin, async (req, res) => {
  try {
    const { role, status, approved } = req.query;
    let filter = {};

    if (role) filter.role = role;
    if (status === 'active') filter.isActive = true;
    if (status === 'inactive') filter.isActive = false;
    if (approved === 'true') filter.isApproved = true;
    if (approved === 'false') filter.isApproved = false;

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 });

    res.json(users);

  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/doctors/pending
// @desc    Get pending doctor approvals
// @access  Private (Admin only)
router.get('/doctors/pending', auth, requireAdmin, async (req, res) => {
  try {
    const pendingDoctors = await User.find({
      role: 'doctor',
      isApproved: false,
      isActive: true
    })
    .select('-password')
    .sort({ createdAt: -1 });

    res.json(pendingDoctors);

  } catch (error) {
    console.error('Get pending doctors error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/admin/users/:id/approve
// @desc    Approve a doctor
// @access  Private (Admin only)
router.put('/users/:id/approve', auth, requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role !== 'doctor') {
      return res.status(400).json({ message: 'Only doctors can be approved' });
    }

    user.isApproved = true;
    await user.save();

    res.json({
      message: 'Doctor approved successfully',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isApproved: user.isApproved
      }
    });

  } catch (error) {
    console.error('Approve user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/admin/users/:id/status
// @desc    Update user status (active/inactive)
// @access  Private (Admin only)
router.put('/users/:id/status', auth, requireAdmin, [
  body('isActive').isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const { isActive } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isActive = isActive;
    await user.save();

    res.json({
      message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isActive: user.isActive
      }
    });

  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/admin/users/:id
// @desc    Delete a user
// @access  Private (Admin only)
router.delete('/users/:id', auth, requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if user has active appointments
    const activeAppointments = await Appointment.find({
      $or: [
        { doctor: user._id, status: { $in: ['pending', 'confirmed'] } },
        { patient: user._id, status: { $in: ['pending', 'confirmed'] } }
      ]
    });

    if (activeAppointments.length > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete user with active appointments' 
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({ message: 'User deleted successfully' });

  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/dashboard
// @desc    Get admin dashboard statistics
// @access  Private (Admin only)
router.get('/dashboard', auth, requireAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalDoctors = await User.countDocuments({ role: 'doctor' });
    const totalPatients = await User.countDocuments({ role: 'patient' });
    const pendingDoctors = await User.countDocuments({ 
      role: 'doctor', 
      isApproved: false 
    });
    const activeDoctors = await User.countDocuments({ 
      role: 'doctor', 
      isApproved: true, 
      isActive: true 
    });
    const totalAppointments = await Appointment.countDocuments();
    const totalSessions = await Session.countDocuments();

    // Recent activity
    const recentUsers = await User.find()
      .select('firstName lastName email role createdAt')
      .sort({ createdAt: -1 })
      .limit(5);

    const recentAppointments = await Appointment.find()
      .populate('doctor', 'firstName lastName')
      .populate('patient', 'firstName lastName')
      .sort({ createdAt: -1 })
      .limit(5);

    const dashboard = {
      statistics: {
        totalUsers,
        totalDoctors,
        totalPatients,
        pendingDoctors,
        activeDoctors,
        totalAppointments,
        totalSessions
      },
      recentActivity: {
        users: recentUsers,
        appointments: recentAppointments
      }
    };

    res.json(dashboard);

  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/appointments
// @desc    Get all appointments (admin view)
// @access  Private (Admin only)
router.get('/appointments', auth, requireAdmin, async (req, res) => {
  try {
    const { status, date, doctorId, patientId } = req.query;
    let filter = {};

    if (status) filter.status = status;
    if (doctorId) filter.doctor = doctorId;
    if (patientId) filter.patient = patientId;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      filter.date = { $gte: startDate, $lt: endDate };
    }

    const appointments = await Appointment.find(filter)
      .populate('doctor', 'firstName lastName email')
      .populate('patient', 'firstName lastName email')
      .sort({ date: -1 });

    res.json(appointments);

  } catch (error) {
    console.error('Get admin appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/sessions
// @desc    Get all sessions (admin view)
// @access  Private (Admin only)
router.get('/sessions', auth, requireAdmin, async (req, res) => {
  try {
    const { doctorId, patientId } = req.query;
    let filter = {};

    if (doctorId) filter.doctor = doctorId;
    if (patientId) filter.patient = patientId;

    const sessions = await Session.find(filter)
      .populate('doctor', 'firstName lastName email')
      .populate('patient', 'firstName lastName email')
      .populate('appointment')
      .sort({ date: -1 });

    res.json(sessions);

  } catch (error) {
    console.error('Get admin sessions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/admin/users/:id/profile
// @desc    Update user profile (admin override)
// @access  Private (Admin only)
router.put('/users/:id/profile', auth, requireAdmin, [
  body('firstName').optional().trim().notEmpty(),
  body('lastName').optional().trim().notEmpty(),
  body('email').optional().isEmail().normalizeEmail(),
  body('phone').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const { firstName, lastName, email, phone } = req.body;
    const updateFields = {};

    if (firstName) updateFields.firstName = firstName;
    if (lastName) updateFields.lastName = lastName;
    if (email) updateFields.email = email;
    if (phone) updateFields.phone = phone;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      message: 'User profile updated successfully',
      user
    });

  } catch (error) {
    console.error('Update user profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router; 