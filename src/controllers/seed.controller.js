const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Course = require('../models/Course');

async function seed() {
  const [u] = await Promise.all([
    (async () => {
      const email = 'student@example.com';
      const name = 'Student One';
      const passwordHash = await bcrypt.hash('password', 10);
      const existing = await User.findOne({ email });
      if (!existing) await User.create({ email, name, passwordHash });
    })(),
    (async () => {
      const count = await Course.countDocuments();
      if (count === 0) {
        await Course.insertMany([
          { code: 'CS101', title: 'Intro to CS', description: 'Basics of CS', seats: 50 },
          { code: 'MATH201', title: 'Calculus I', description: 'Differential Calculus', seats: 45 },
          { code: 'PHY150', title: 'Physics Fundamentals', description: 'Mechanics and waves', seats: 40 },
        ]);
      }
    })(),
  ]);
}

module.exports = { seed };
