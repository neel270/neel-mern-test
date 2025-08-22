const response = require('../../helpers/response.helper');
const authService = require('../../service/auth/auth.service');

/**
 * User Registration
 */
const register = async (req, res) => {
  try {
    const result = await authService.registerUser(req.body);
    return response.successResponse(
      req,
      res,
      'User registered successfully',
      result,
      201
    );
  } catch (error) {
    return response.errorResponse(
      req,
      res,
      error.message,
      {},
      error.statusCode || 500
    );
  }
};

/**
 * User Login
 */
const login = async (req, res) => {
  try {
    const result = await authService.loginUser(req.body);
    return response.successResponse(req, res, 'Login successful', result);
  } catch (error) {
    return response.errorResponse(
      req,
      res,
      error.message,
      {},
      error.statusCode || 500
    );
  }
};

/**
 * Admin Login
 */
const adminLogin = async (req, res) => {
  try {
    const result = await authService.loginAdmin(req.body);
    return response.successResponse(req, res, 'Admin login successful', result);
  } catch (error) {
    return response.errorResponse(
      req,
      res,
      error.message,
      {},
      error.statusCode || 500
    );
  }
};

/**
 * Get Current User Profile
 */
const getProfile = async (req, res) => {
  try {
    const userId = req.payload.user.user_id;
    const result = await authService.getUserProfile(userId);
    return response.successResponse(
      req,
      res,
      'Profile retrieved successfully',
      result
    );
  } catch (error) {
    return response.errorResponse(
      req,
      res,
      error.message,
      {},
      error.statusCode || 500
    );
  }
};

/**
 * Update User Profile
 */
const updateProfile = async (req, res) => {
  try {
    const userId = req.payload.user.user_id;
    const result = await authService.updateUserProfile(userId, req.body);
    return response.successResponse(
      req,
      res,
      'Profile updated successfully',
      result
    );
  } catch (error) {
    return response.errorResponse(
      req,
      res,
      error.message,
      {},
      error.statusCode || 500
    );
  }
};

module.exports = {
  register,
  login,
  adminLogin,
  getProfile,
  updateProfile,
};
