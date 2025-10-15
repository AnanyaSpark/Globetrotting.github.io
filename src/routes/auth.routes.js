const express = require('express');
const router = express.Router();
const { redirectIfAuthed, showLogin, login, logout } = require('../controllers/auth.controller');

router.get('/login', redirectIfAuthed, showLogin);
router.post('/login', login);
router.post('/logout', logout);

module.exports = router;
