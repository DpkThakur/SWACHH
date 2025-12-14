// Routes for handling authentication
const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');

// @route   POST api/auth/register
// @desc    Register a user
// @access  Public
router.post('/register', authController.register);

// @route   POST api/auth/login
// @desc    Login user (using email or username)
// @access  Public
router.post('/login', authController.login);

module.exports = router;
