const { log } = require('../../helpers/logs.helper');
const {
  accessToken,
  generateUserTokenPayload,
} = require('../../middleware/jwt.helper');
const { User } = require('../../models');

class AuthService {
  /**
   * Register new user
   */
  async registerUser(userData) {
    try {
      const { first_name, last_name, email, password, phone } = userData;

      // Check if user already exists
      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        throw {
          statusCode: 409,
          message: 'User already exists with this email',
        };
      }

      // Create new user
      const newUser = new User({
        first_name,
        last_name,
        email: email.toLowerCase(),
        password,
        phone,
        user_type: 1, // Regular user
        user_status: 1, // Active
        admin_status: 1, // Active
      });

      await newUser.save();

      // Generate token payload
      const tokenPayload = await generateUserTokenPayload(newUser);
      const token = await accessToken(tokenPayload);

      log('INFO', 'User registered successfully', {
        user_id: newUser._id,
        email,
      });

      return {
        user: newUser,
        token,
      };
    } catch (error) {
      if (error.statusCode) {
        throw error;
      }
      log('SERVER_ERROR', 'Registration error', error);
      throw {
        statusCode: 500,
        message: 'Registration failed',
      };
    }
  }

  /**
   * User login
   */
  async loginUser(loginData) {
    try {
      const { email, password } = loginData;

      // Find user by email
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        throw {
          statusCode: 401,
          message: 'Invalid email or password',
        };
      }

      // Check if user is active
      if (user.user_status === 2) {
        throw {
          statusCode: 403,
          message: 'Account is deactivated',
        };
      }

      if (user.admin_status === 2) {
        throw {
          statusCode: 403,
          message: 'Account deactivated by admin',
        };
      }

      // Verify password
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        throw {
          statusCode: 401,
          message: 'Invalid email or password',
        };
      }

      // Generate token payload
      const tokenPayload = await generateUserTokenPayload(user);
      const token = await accessToken(tokenPayload);

      log('INFO', 'User logged in successfully', { user_id: user._id, email });

      return {
        user,
        token,
      };
    } catch (error) {
      if (error.statusCode) {
        throw error;
      }
      log('SERVER_ERROR', 'Login error', error);
      throw {
        statusCode: 500,
        message: 'Login failed',
      };
    }
  }

  /**
   * Admin login
   */
  async loginAdmin(loginData) {
    try {
      const { email, password } = loginData;

      // Find admin user by email
      const user = await User.findOne({
        email: email.toLowerCase(),
        user_type: 2, // Admin user type
      });

      if (!user) {
        throw {
          statusCode: 401,
          message: 'Invalid admin credentials',
        };
      }

      // Check if admin is active
      if (user.user_status === 2) {
        throw {
          statusCode: 403,
          message: 'Admin account is deactivated',
        };
      }

      // Verify password
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        throw {
          statusCode: 401,
          message: 'Invalid admin credentials',
        };
      }

      // Generate token payload
      const tokenPayload = await generateUserTokenPayload(user);
      const token = await accessToken(tokenPayload);

      log('INFO', 'Admin logged in successfully', { user_id: user._id, email });

      return {
        user,
        token,
      };
    } catch (error) {
      if (error.statusCode) {
        throw error;
      }
      log('SERVER_ERROR', 'Admin login error', error);
      throw {
        statusCode: 500,
        message: 'Admin login failed',
      };
    }
  }

  /**
   * Get user profile
   */
  async getUserProfile(userId) {
    try {
      const user = await User.findById(userId);

      if (!user) {
        throw {
          statusCode: 404,
          message: 'User not found',
        };
      }

      return { user };
    } catch (error) {
      if (error.statusCode) {
        throw error;
      }
      log('SERVER_ERROR', 'Get profile error', error);
      throw {
        statusCode: 500,
        message: 'Failed to get profile',
      };
    }
  }

  /**
   * Update user profile
   */
  async updateUserProfile(userId, updateData) {
    try {
      const { first_name, last_name, phone } = updateData;

      const user = await User.findByIdAndUpdate(
        userId,
        { first_name, last_name, phone },
        { new: true, runValidators: true }
      );

      if (!user) {
        throw {
          statusCode: 404,
          message: 'User not found',
        };
      }

      log('INFO', 'Profile updated successfully', { user_id: userId });

      return { user };
    } catch (error) {
      if (error.statusCode) {
        throw error;
      }
      log('SERVER_ERROR', 'Update profile error', error);
      throw {
        statusCode: 500,
        message: 'Failed to update profile',
      };
    }
  }
}

module.exports = new AuthService();
