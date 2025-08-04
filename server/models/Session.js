import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema({
  appointment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
    required: true
  },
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
    default: Date.now
  },
  symptoms: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  diagnosis: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  treatment: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  prescription: [{
    medicine: {
      type: String,
      required: true,
      trim: true
    },
    dosage: {
      type: String,
      required: true,
      trim: true
    },
    frequency: {
      type: String,
      required: true,
      trim: true
    },
    duration: {
      type: String,
      trim: true
    },
    instructions: {
      type: String,
      trim: true
    }
  }],
  vitalSigns: {
    bloodPressure: String,
    heartRate: String,
    temperature: String,
    weight: String,
    height: String
  },
  followUpDate: {
    type: Date
  },
  followUpNotes: {
    type: String,
    trim: true,
    maxlength: 500
  },
  isCompleted: {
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
sessionSchema.index({ doctor: 1, date: -1 });
sessionSchema.index({ patient: 1, date: -1 });
sessionSchema.index({ appointment: 1 });

// Virtual for session summary
sessionSchema.virtual('summary').get(function() {
  return {
    id: this._id,
    date: this.date,
    diagnosis: this.diagnosis,
    treatment: this.treatment,
    hasPrescription: this.prescription && this.prescription.length > 0,
    followUpDate: this.followUpDate
  };
});

// Method to get prescription summary
sessionSchema.methods.getPrescriptionSummary = function() {
  if (!this.prescription || this.prescription.length === 0) {
    return 'No prescriptions';
  }
  
  return this.prescription.map(med => 
    `${med.medicine} - ${med.dosage} ${med.frequency}`
  ).join(', ');
};

// Method to check if session has follow-up
sessionSchema.methods.hasFollowUp = function() {
  return this.followUpDate && this.followUpDate > new Date();
};

// Method to get session notes summary
sessionSchema.methods.getNotesSummary = function() {
  const notes = [];
  if (this.symptoms) notes.push(`Symptoms: ${this.symptoms}`);
  if (this.diagnosis) notes.push(`Diagnosis: ${this.diagnosis}`);
  if (this.treatment) notes.push(`Treatment: ${this.treatment}`);
  
  return notes.join('\n');
};

// Ensure virtual fields are serialized
sessionSchema.set('toJSON', {
  virtuals: true
});

export default mongoose.model('Session', sessionSchema); 