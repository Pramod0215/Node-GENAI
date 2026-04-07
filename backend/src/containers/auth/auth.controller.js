const authService = require('./auth.service');
const ApiResponse = require('../../utils/apiResponse');
const logger = require('../../utils/logger');

class AuthController {
  // Register user
  async register(req, res, next) {
    try {
      const { firstName, lastName, email, password, role, phone } = req.body;

      const result = await authService.register({
        firstName,
        lastName,
        email,
        password,
        role,
        phone
      });

      res.status(201).json(
        ApiResponse.created('User registered successfully', result)
      );
    } catch (error) {
      logger.error('Register controller error:', error.message);
      next(error);
    }
  }

  // Login user
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      console.log('Login attempt with email:', email);
      const result = await authService.login(email, password);
        console.log('Login successful:', result);
      res.json(
        ApiResponse.success('Login successful', result)
      );
    } catch (error) {
      logger.error('Login controller error:', error.message);
      next(error);
    }
  }

  // Get user profile
  async getProfile(req, res, next) {
    try {
      const userId = req.user.userId;

      const profile = await authService.getProfile(userId);

      res.json(
        ApiResponse.success('Profile retrieved successfully', profile)
      );
    } catch (error) {
      logger.error('Get profile controller error:', error.message);
      next(error);
    }
  }

  // Update user profile
  async updateProfile(req, res, next) {
    try {
      const userId = req.user.userId;
      const updateData = req.body;

      const updatedProfile = await authService.updateProfile(userId, updateData);

      res.json(
        ApiResponse.updated('Profile updated successfully', updatedProfile)
      );
    } catch (error) {
      logger.error('Update profile controller error:', error.message);
      next(error);
    }
  }
}

module.exports = new AuthController();