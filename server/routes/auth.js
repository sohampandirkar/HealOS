import express from 'express';
import { body, validationResult } from 'express-validator';
import { db } from '../db/index.js';
import { users } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import { requireAuth } from '../middleware/clerk.js';

const router = express.Router();

// @route   POST /api/auth/sync-user
// @desc    Sync Clerk user with local database
// @access  Private (Clerk authenticated)
router.post('/sync-user', requireAuth, [
  body('role').isIn(['doctor', 'patient']),
  body('phone').optional().trim(),
  body('dateOfBirth').optional().isISO8601(),
  body('gender').optional().isIn(['male', 'female', 'other']),
  body('address').optional().trim(),
  body('emergencyContact').optional().trim(),
  body('emergencyPhone').optional().trim(),
  // Doctor-specific fields
  body('specialization').optional().trim(),
  body('qualifications').optional().trim(),
  body('experience').optional().isInt({ min: 0 }),
  body('bio').optional().trim(),
  body('accentColor').optional().trim(),
  body('socialLinks').optional().isObject(),
  // Patient-specific fields
  body('medicalHistory').optional().isArray(),
  body('allergies').optional().isArray(),
  body('medications').optional().isArray(),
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
      role,
      phone,
      dateOfBirth,
      gender,
      address,
      emergencyContact,
      emergencyPhone,
      specialization,
      qualifications,
      experience,
      bio,
      accentColor,
      socialLinks,
      medicalHistory,
      allergies,
      medications
    } = req.body;

    // Check if user already exists in local database
    const existingUser = await db.select().from(users).where(eq(users.id, req.user.id));
    
    if (existingUser.length > 0) {
      return res.status(400).json({ 
        success: false,
        message: 'User already synced' 
      });
    }

    // Create user in local database
    const userData = {
      id: req.user.id,
      email: req.user.email,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      role,
      phone,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
      gender,
      address,
      emergencyContact,
      emergencyPhone,
      specialization,
      qualifications,
      experience,
      bio,
      accentColor: accentColor || '#3B82F6',
      socialLinks,
      medicalHistory,
      allergies,
      medications,
      isApproved: role === 'patient' // Patients are auto-approved
    };

    await db.insert(users).values(userData);

    res.status(201).json({
      success: true,
      message: 'User synced successfully',
      user: {
        id: req.user.id,
        email: req.user.email,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        role,
        isApproved: role === 'patient'
      }
    });

  } catch (error) {
    console.error('Sync user error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', requireAuth, async (req, res) => {
  try {
    const user = await db.select().from(users).where(eq(users.id, req.user.id));
    
    if (user.length === 0) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found in local database' 
      });
    }

    res.json({
      success: true,
      user: user[0]
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', requireAuth, [
  body('firstName').optional().trim().notEmpty(),
  body('lastName').optional().trim().notEmpty(),
  body('phone').optional().trim(),
  body('dateOfBirth').optional().isISO8601(),
  body('gender').optional().isIn(['male', 'female', 'other']),
  body('address').optional().trim(),
  body('emergencyContact').optional().trim(),
  body('emergencyPhone').optional().trim(),
  body('bio').optional().trim(),
  body('accentColor').optional().trim(),
  body('socialLinks').optional().isObject(),
  body('medicalHistory').optional().isArray(),
  body('allergies').optional().isArray(),
  body('medications').optional().isArray(),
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

    const updateFields = { ...req.body };
    delete updateFields.id; // Prevent ID update
    delete updateFields.email; // Prevent email update
    delete updateFields.role; // Prevent role update
    delete updateFields.isApproved; // Prevent approval status update

    // Update user in local database
    await db.update(users)
      .set({
        ...updateFields,
        updatedAt: new Date()
      })
      .where(eq(users.id, req.user.id));

    // Get updated user
    const updatedUser = await db.select().from(users).where(eq(users.id, req.user.id));

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: updatedUser[0]
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

// @route   DELETE /api/auth/account
// @desc    Delete user account
// @access  Private
router.delete('/account', requireAuth, async (req, res) => {
  try {
    // Delete user from local database
    await db.delete(users).where(eq(users.id, req.user.id));

    // Note: Clerk user deletion should be handled on the frontend
    // using Clerk's deleteUser() method

    res.json({
      success: true,
      message: 'Account deleted successfully'
    });

  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
});

export default router; 