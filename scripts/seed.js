require('dotenv').config();
const { connectToDatabase } = require('../src/config/database');
const { seed } = require('../src/controllers/seed.controller');

(async () => {
  try {
    await connectToDatabase();
    await seed();
    console.log('Seed complete');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
