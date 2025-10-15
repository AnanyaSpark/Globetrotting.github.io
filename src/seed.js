import dotenv from 'dotenv';
dotenv.config();
import { Course } from './models/Course.js';
import { User } from './models/User.js';
import { connectDb } from './models/db.js';

async function seed() {
  await connectDb();
  const courses = [
    { code: 'CS101', title: 'Intro to Computer Science', seats: 30 },
    { code: 'MATH201', title: 'Calculus II', seats: 25 },
    { code: 'ENG150', title: 'Academic Writing', seats: 40 },
  ];
  await Course.deleteMany({});
  await Course.insertMany(courses);
  const email = 'student@example.com';
  const password = 'password123';
  if (!await User.findOne({ email })) {
    await User.register(email, password);
  }
  console.log('Seed complete. Login:', email, password);
  process.exit(0);
}

seed().catch((e) => { console.error(e); process.exit(1); });
