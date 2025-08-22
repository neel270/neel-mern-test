const response = require('../../helpers/response.helper');
const productService = require('../../service/product/product.service');

/**
 * Create Product
 */
const createProduct = async (req, res) => {
  try {
    const userId = req.payload.user.user_id;
    const uploadedFiles = req.files || [];
    const result = await productService.createProduct(
      req.body,
      userId,
      uploadedFiles
    );
    return response.successResponse(
      req,
      res,
      'Product created successfully',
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
 * Get All Products with Pagination and Filters
 */
const getAllProducts = async (req, res) => {
  try {
    const result = await productService.getAllProducts(req.query);
    return response.successResponse(
      req,
      res,
      'Products retrieved successfully',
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
 * Get Product by ID
 */
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await productService.getProductById(id);
    return response.successResponse(
      req,
      res,
      'Product retrieved successfully',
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
 * Update Product
 */
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.payload.user.user_id;
    const uploadedFiles = req.files || [];
    const result = await productService.updateProduct(
      id,
      req.body,
      userId,
      uploadedFiles
    );
    return response.successResponse(
      req,
      res,
      'Product updated successfully',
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
 * Delete Product (Soft Delete)
 */
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.payload.user.user_id;
    const result = await productService.deleteProduct(id, userId);
    return response.successResponse(
      req,
      res,
      'Product deleted successfully',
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
 * Get Product Categories
 */
const getCategories = async (req, res) => {
  try {
    const result = await productService.getCategories();
    return response.successResponse(
      req,
      res,
      'Categories retrieved successfully',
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
 * Get Product Brands
 */
const getBrands = async (req, res) => {
  try {
    const result = await productService.getBrands();
    return response.successResponse(
      req,
      res,
      'Brands retrieved successfully',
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
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getCategories,
  getBrands,
};
