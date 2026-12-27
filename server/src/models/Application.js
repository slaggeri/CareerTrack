import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  location: { type: String, trim: true, maxlength: 100, default: '' },
  jobType: { type: String, enum: ['Full-time', 'Internship', 'Contract', 'Part-time'], default: 'Full-time' },
  status: { type: String, enum: ['Applied', 'Shortlisted', 'Interview', 'Offered', 'Rejected'], default: 'Applied' },
  appliedDate: { type: Date, default: Date.now },
  interviewDate: { type: Date, default: null },
  jobUrl: { type: String, trim: true, default: '' },
  notes: { type: String, trim: true, maxlength: 1000, default: '' }
}, { timestamps: true });

applicationSchema.index({ company: 1, role: 1 });
export default mongoose.model('Application', applicationSchema);
