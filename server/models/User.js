import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['doctor', 'patient', 'admin'],
    required: true
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  isApproved: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Doctor-specific fields
userSchema.add({
  doctorProfile: {
    photo: {
      type: String,
      default: null
    },
    qualifications: [{
      type: String,
      trim: true
    }],
    bio: {
      type: String,
      maxlength: 1000
    },
    specialization: {
      type: String,
      trim: true
    },
    experience: {
      type: Number,
      min: 0
    },
    accentColor: {
      type: String,
      default: '#3B82F6' // Default blue
    },
    socialLinks: {
      website: String,
      linkedin: String,
      twitter: String
    },
    consultationFee: {
      type: Number,
      default: 0
    },
    availableSlots: [{
      day: {
        type: String,
        enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
      },
      startTime: String,
      endTime: String,
      isAvailable: {
        type: Boolean,
        default: true
      }
    }]
  }
});

// Patient-specific fields
userSchema.add({
  patientProfile: {
    dateOfBirth: Date,
    gender: {
      type: String,
      enum: ['male', 'female', 'other']
    },
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String
    },
    medicalHistory: [{
      condition: String,
      diagnosedDate: Date,
      isActive: {
        type: Boolean,
        default: true
      }
    }],
    allergies: [String],
    currentMedications: [{
      name: String,
      dosage: String,
      frequency: String
    }]
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Get full name
userSchema.methods.getFullName = function() {
  return `${this.firstName} ${this.lastName}`;
};

// Get user type
userSchema.methods.getUserType = function() {
  return this.role;
};

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  return this.getFullName();
});

// Ensure virtual fields are serialized
userSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    delete ret.password;
    return ret;
  }
});

export default mongoose.model('User', userSchema); 