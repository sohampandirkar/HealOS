import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  startTime: {
    type: String,
    required: true
  },
  endTime: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed', 'no-show'],
    default: 'pending'
  },
  appointmentType: {
    type: String,
    enum: ['consultation', 'follow-up', 'emergency', 'routine'],
    default: 'consultation'
  },
  reason: {
    type: String,
    trim: true,
    maxlength: 500
  },
  notes: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  consultationFee: {
    type: Number,
    default: 0
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  reminderSent: {
    type: Boolean,
    default: false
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

// Index for efficient queries
appointmentSchema.index({ doctor: 1, date: 1 });
appointmentSchema.index({ patient: 1, date: 1 });
appointmentSchema.index({ status: 1, date: 1 });

// Virtual for appointment duration
appointmentSchema.virtual('duration').get(function() {
  if (this.startTime && this.endTime) {
    const start = new Date(`2000-01-01T${this.startTime}`);
    const end = new Date(`2000-01-01T${this.endTime}`);
    return (end - start) / (1000 * 60); // Duration in minutes
  }
  return 0;
});

// Virtual for isUpcoming
appointmentSchema.virtual('isUpcoming').get(function() {
  const now = new Date();
  const appointmentDate = new Date(this.date);
  return appointmentDate > now && this.status === 'confirmed';
});

// Virtual for isPast
appointmentSchema.virtual('isPast').get(function() {
  const now = new Date();
  const appointmentDate = new Date(this.date);
  return appointmentDate < now;
});

// Method to check if appointment is available
appointmentSchema.methods.isAvailable = function() {
  return this.status === 'pending' || this.status === 'confirmed';
};

// Method to get appointment summary
appointmentSchema.methods.getSummary = function() {
  return {
    id: this._id,
    date: this.date,
    time: `${this.startTime} - ${this.endTime}`,
    status: this.status,
    type: this.appointmentType,
    doctor: this.doctor,
    patient: this.patient
  };
};

// Ensure virtual fields are serialized
appointmentSchema.set('toJSON', {
  virtuals: true
});

export default mongoose.model('Appointment', appointmentSchema); 