const express = require('express');
const router = express.Router();
const { requireAuth } = require('../controllers/auth.controller');
const { registerForCourse } = require('../controllers/course.controller');

router.post('/', requireAuth, registerForCourse);

module.exports = router;
