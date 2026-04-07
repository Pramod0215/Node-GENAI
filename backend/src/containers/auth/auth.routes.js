const express = require('express');
const authController = require('./auth.controller');
const { authenticateToken } = require('../../middlewares/auth.middleware');
const { validate, registerSchema, loginSchema, updateProfileSchema } = require('./auth.validation');

const router = express.Router();

// Public routes
router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);

// Protected routes
router.get('/profile', authenticateToken, authController.getProfile);
router.put('/profile', authenticateToken, validate(updateProfileSchema), authController.updateProfile);

module.exports = router;