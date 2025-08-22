// New MongoDB-based routes

// Legacy routes (keeping for compatibility)
const authRoutes = require('./auth/auth.route');
const productRoutes = require('./product/product.route');

const { HOST_URL_PREFIX } = process.env;
module.exports = app => {
  /** New MongoDB-based API Routes */
  app.use(`${HOST_URL_PREFIX}/auth`, authRoutes);
  app.use(`${HOST_URL_PREFIX}/products`, productRoutes);
};
