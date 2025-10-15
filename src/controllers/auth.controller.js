const bcrypt = require('bcryptjs');
const User = require('../models/User');

function requireAuth(req, res, next) {
  if (!req.session.user) return res.redirect('/login');
  next();
}

function redirectIfAuthed(req, res, next) {
  if (req.session.user) return res.redirect('/courses');
  next();
}

async function showLogin(req, res) {
  res.render('auth/login', { error: null });
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).render('auth/login', { error: 'Invalid credentials' });
  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).render('auth/login', { error: 'Invalid credentials' });
  req.session.user = { id: user._id, name: user.name, email: user.email };
  res.redirect('/courses');
}

function logout(req, res) {
  req.session.destroy(() => {
    res.redirect('/login');
  });
}

module.exports = { requireAuth, redirectIfAuthed, showLogin, login, logout };
