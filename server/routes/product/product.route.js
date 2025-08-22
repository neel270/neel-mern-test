const express = require('express');
const { validate } = require('express-validation');

const productController = require('../../controllers/product/product.controller');
const jwtHelper = require('../../middleware/jwt.helper');
const uploadMiddleware = require('../../middleware/upload.middleware');
const productValidation = require('../../validations/product.validation');

const router = express.Router();

// All product routes require authentication
router.use(jwtHelper.verifyAccessToken);

// Product CRUD routes
router.post(
  '/',
  uploadMiddleware.uploadProductImages,
  validate(productValidation.createProduct),
  productController.createProduct
);

router.get('/', productController.getAllProducts);

router.get('/categories', productController.getCategories);

router.get('/brands', productController.getBrands);

router.get(
  '/:id',
  validate(productValidation.getProductById),
  productController.getProductById
);

router.put(
  '/:id',
  uploadMiddleware.uploadProductImages,
  validate(productValidation.updateProduct),
  productController.updateProduct
);

router.delete(
  '/:id',
  validate(productValidation.deleteProduct),
  productController.deleteProduct
);

module.exports = router;
