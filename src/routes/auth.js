import express from 'express';
import { User } from '../models/User.js';
import { redirectIfAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/login', redirectIfAuth, (req, res) => {
  res.render('login', { error: null });
});

router.post('/login', redirectIfAuth, async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.verifyPassword(password))) {
    return res.status(401).render('login', { error: 'Invalid credentials' });
  }
  req.session.userId = user._id.toString();
  res.redirect('/courses');
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
});

router.get('/register', redirectIfAuth, (req, res) => {
  res.render('register', { error: null });
});

router.post('/register', redirectIfAuth, async (req, res) => {
  const { email, password } = req.body;
  try {
    await User.register(email, password);
    res.redirect('/login');
  } catch (err) {
    res.status(400).render('register', { error: 'Email already in use' });
  }
});

export default router;
