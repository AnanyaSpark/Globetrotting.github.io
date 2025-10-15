const express = require('express');
const router = express.Router();
const { requireAuth } = require('../controllers/auth.controller');
const { listCourses, registerForCourse, myRegistrations } = require('../controllers/course.controller');

router.get('/', requireAuth, listCourses);
router.post('/register', requireAuth, registerForCourse);
router.get('/my', requireAuth, myRegistrations);
router.get('/register', requireAuth, (req, res) => {
  res.render('courses/register');
});

module.exports = router;
