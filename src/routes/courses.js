import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { Course } from '../models/Course.js';
import { Registration } from '../models/Registration.js';

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const [courses, registrations] = await Promise.all([
    Course.find({}).sort({ code: 1 }).lean(),
    Registration.find({ userId: req.session.userId }).lean(),
  ]);
  const registeredCourseIds = new Set(registrations.map(r => r.courseId.toString()));
  res.render('courses', { title: 'Courses', courses, registeredCourseIds });
});

router.post('/:courseId/register', requireAuth, async (req, res) => {
  const courseId = req.params.courseId;
  try {
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).send('Course not found');

    const registeredCount = await Registration.countDocuments({ courseId });
    if (registeredCount >= course.seats) {
      return res.status(400).send('No seats available');
    }

    await Registration.create({ userId: req.session.userId, courseId });
    res.redirect('/courses');
  } catch (err) {
    res.status(400).send('Already registered');
  }
});

router.post('/:courseId/drop', requireAuth, async (req, res) => {
  const courseId = req.params.courseId;
  await Registration.deleteOne({ userId: req.session.userId, courseId });
  res.redirect('/courses');
});

export default router;
