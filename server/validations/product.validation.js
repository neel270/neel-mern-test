const Joi = require('joi');

const createProduct = {
  body: Joi.object({
    name: Joi.string().required().trim().min(2).max(200),
    description: Joi.string().optional().trim().max(1000),
    price: Joi.number().required().min(0),
    category: Joi.string().required().trim().min(2).max(100),
    brand: Joi.string().optional().trim().max(100),
    sku: Joi.string().optional().trim().max(100),
    stock_quantity: Joi.number().optional().min(0),
    images: Joi.array().items(Joi.string().uri()).optional(),
    tags: Joi.array().items(Joi.string().trim()).optional(),
    specifications: Joi.object().optional(),
    featured: Joi.boolean().optional(),
  }),
};

const updateProduct = {
  params: Joi.object({
    id: Joi.string().required().hex().length(24),
  }),
  body: Joi.object({
    name: Joi.string().optional().trim().min(2).max(200),
    description: Joi.string().optional().trim().max(1000),
    price: Joi.number().optional().min(0),
    category: Joi.string().optional().trim().min(2).max(100),
    brand: Joi.string().optional().trim().max(100),
    sku: Joi.string().optional().trim().max(100),
    stock_quantity: Joi.number().optional().min(0),
    images: Joi.array().items(Joi.string().uri()).optional(),
    tags: Joi.array().items(Joi.string().trim()).optional(),
    specifications: Joi.object().optional(),
    featured: Joi.boolean().optional(),
    status: Joi.number().optional().valid(1, 2),
  }),
};

const getProductById = {
  params: Joi.object({
    id: Joi.string().required().hex().length(24),
  }),
};

const deleteProduct = {
  params: Joi.object({
    id: Joi.string().required().hex().length(24),
  }),
};

module.exports = {
  createProduct,
  updateProduct,
  getProductById,
  deleteProduct,
};
