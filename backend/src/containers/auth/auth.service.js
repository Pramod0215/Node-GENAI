const jwt = require('jsonwebtoken');
const User = require('./auth.model');
const { JWT_SECRET, JWT_EXPIRE } = require('../../config/env');
const logger = require('../../utils/logger');

class AuthService {
  // Register a new user
  async register(userData) {
    try {
      const { email, password, firstName, lastName, role, phone } = userData;

      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error('User already exists with this email');
      }

      // Create new user
      const user = await User.create({
        firstName,
        lastName,
        email,
        password,
        role: role || 'patient',
        phone
      });

      // Generate JWT token
      const token = this.generateToken(user._id, user.role);

      logger.info(`New user registered: ${user.email}`);

      return {
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
          phone: user.phone
        },
        token
      };
    } catch (error) {
      logger.error('Registration error:', error.message);
      throw error;
    }
  }

  // Login user
  async login(email, password) {
    console.log('Login attempt with email:', email);
    try {
      // Find user and include password for comparison
      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        throw new Error('Invalid credentials');
      }

      // Check if user is active
      if (!user.isActive) {
        throw new Error('Account is deactivated');
      }

      // Check password
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        throw new Error('Invalid credentials');
      }

      // Generate JWT token
      const token = this.generateToken(user._id, user.role);

      logger.info(`User logged in: ${user.email}`);

      return {
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
          phone: user.phone
        },
        token
      };
    } catch (error) {
      logger.error('Login error:', error.message);
      throw error;
    }
  }

  // Get user profile
  async getProfile(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      return {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        phone: user.phone,
        isActive: user.isActive,
        createdAt: user.createdAt
      };
    } catch (error) {
      logger.error('Get profile error:', error.message);
      throw error;
    }
  }

  // Update user profile
  async updateProfile(userId, updateData) {
    try {
      const allowedFields = ['firstName', 'lastName', 'phone'];
      const updates = {};

      Object.keys(updateData).forEach(key => {
        if (allowedFields.includes(key)) {
          updates[key] = updateData[key];
        }
      });

      const user = await User.findByIdAndUpdate(
        userId,
        updates,
        { new: true, runValidators: true }
      );

      if (!user) {
        throw new Error('User not found');
      }

      logger.info(`User profile updated: ${user.email}`);

      return {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        phone: user.phone
      };
    } catch (error) {
      logger.error('Update profile error:', error.message);
      throw error;
    }
  }

  // Generate JWT token
  generateToken(userId, role) {
    return jwt.sign(
      { userId, role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRE }
    );
  }

  // Verify token (for internal use)
  verifyToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
}

module.exports = new AuthService();