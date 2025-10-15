import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  seats: { type: Number, default: 30 },
});

export const Course = mongoose.model('Course', courseSchema);
