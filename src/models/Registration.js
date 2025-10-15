import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
}, { timestamps: true });

registrationSchema.index({ userId: 1, courseId: 1 }, { unique: true });

export const Registration = mongoose.model('Registration', registrationSchema);
