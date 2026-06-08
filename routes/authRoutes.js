const express = require('express');
const router = express.Router();
const { loginUser } = require('../controllers/authController');

// Authentication route for logging in existing users.
router.post('/login', loginUser);

module.exports = router;