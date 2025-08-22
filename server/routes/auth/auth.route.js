const express = require('express');
const { validate } = require('express-validation');

const authController = require('../../controllers/auth/auth.controller');
const { verifyAccessToken } = require('../../middleware/jwt.helper');
const authValidation = require('../../validations/auth.validation');

const router = express.Router();

// Public routes
router.post(
  '/register',
  validate(authValidation.register),
  authController.register
);
router.post('/login', validate(authValidation.login), authController.login);
router.post(
  '/admin/login',
  validate(authValidation.login),
  authController.adminLogin
);

// Protected routes
router.get('/profile', verifyAccessToken, authController.getProfile);
router.put(
  '/profile',
  verifyAccessToken,
  validate(authValidation.updateProfile),
  authController.updateProfile
);

module.exports = router;
