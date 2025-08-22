const Joi = require('joi');

const register = {
  body: Joi.object({
    first_name: Joi.string().required().trim().min(2).max(50),
    last_name: Joi.string().required().trim().min(2).max(50),
    email: Joi.string().required().email().lowercase(),
    password: Joi.string().required().min(6).max(100),
    phone: Joi.string().optional().trim().min(10).max(15),
  }),
};

const login = {
  body: Joi.object({
    email: Joi.string().required().email().lowercase(),
    password: Joi.string().required(),
  }),
};

const updateProfile = {
  body: Joi.object({
    first_name: Joi.string().optional().trim().min(2).max(50),
    last_name: Joi.string().optional().trim().min(2).max(50),
    phone: Joi.string().optional().trim().min(10).max(15),
  }),
};

module.exports = {
  register,
  login,
  updateProfile,
};
