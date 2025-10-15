const Course = require('../models/Course');
const Registration = require('../models/Registration');

async function listCourses(req, res) {
  const courses = await Course.find().sort({ code: 1 });
  res.render('courses/index', { courses });
}

async function registerForCourse(req, res) {
  const userId = req.session.user.id;
  const { courseId } = req.body;
  try {
    await Registration.create({ user: userId, course: courseId });
    res.redirect('/courses');
  } catch (err) {
    res.status(400).render('courses/index', { courses: await Course.find(), error: 'Already registered or invalid' });
  }
}

async function myRegistrations(req, res) {
  const userId = req.session.user.id;
  const regs = await Registration.find({ user: userId }).populate('course');
  res.render('courses/my', { registrations: regs });
}

module.exports = { listCourses, registerForCourse, myRegistrations };
