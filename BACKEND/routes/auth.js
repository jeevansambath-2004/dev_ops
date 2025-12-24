const express = require('express');
const { signup, login, verifyToken } = require('../controllers/auth');

const router = express.Router();

// Signup route
router.post('/signup', signup);

// Login route
router.post('/login', login);

// Verify token route
router.get('/verify', verifyToken);

module.exports = router;
