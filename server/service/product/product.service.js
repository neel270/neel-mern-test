const {
  generateFileUrl,
  getFilePathFromUrl,
  deleteFiles,
} = require('../../helpers/file.helper');
const { log } = require('../../helpers/logs.helper');
const { Product } = require('../../models');

class ProductService {
  /**
   * Create new product
   */
  async createProduct(productData, userId, uploadedFiles = []) {
    try {
      const {
        name,
        description,
        price,
        category,
        brand,
        sku,
        stock_quantity,
        tags,
        specifications,
        featured,
      } = productData;

      // Check if SKU already exists
      if (sku) {
        const existingProduct = await Product.findOne({ sku });
        if (existingProduct) {
          throw {
            statusCode: 409,
            message: 'Product with this SKU already exists',
          };
        }
      }

      // Process uploaded images
      const imageUrls = uploadedFiles.map(file =>
        generateFileUrl(file.filename)
      );

      // Create new product
      const newProduct = new Product({
        name,
        description,
        price,
        category,
        brand,
        sku,
        stock_quantity: stock_quantity || 0,
        images: imageUrls,
        tags: tags
          ? Array.isArray(tags)
            ? tags
            : tags.split(',').map(tag => tag.trim())
          : [],
        specifications: specifications
          ? typeof specifications === 'string'
            ? JSON.parse(specifications)
            : specifications
          : {},
        featured: featured === 'true' || featured === true,
        created_by: userId,
        status: 1, // Active
      });

      await newProduct.save();

      log('INFO', 'Product created successfully', {
        product_id: newProduct._id,
        created_by: userId,
        images_count: imageUrls.length,
      });

      return { product: newProduct };
    } catch (error) {
      if (error.statusCode) {
        throw error;
      }
      log('SERVER_ERROR', 'Create product error', error);
      throw {
        statusCode: 500,
        message: 'Failed to create product',
      };
    }
  }

  /**
   * Get all products with pagination and filters
   */
  async getAllProducts(queryParams) {
    try {
      const {
        page = 1,
        limit = 10,
        category,
        brand,
        status,
        featured,
        search,
        min_price,
        max_price,
        sort_by = 'createdAt',
        sort_order = 'desc',
      } = queryParams;

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const sortOrder = sort_order === 'asc' ? 1 : -1;

      // Build filter object
      const filter = {};

      if (category) filter.category = new RegExp(category, 'i');
      if (brand) filter.brand = new RegExp(brand, 'i');
      if (status) filter.status = parseInt(status);
      if (featured !== undefined) filter.featured = featured === 'true';

      // Price range filter
      if (min_price || max_price) {
        filter.price = {};
        if (min_price) filter.price.$gte = parseFloat(min_price);
        if (max_price) filter.price.$lte = parseFloat(max_price);
      }

      // Search filter
      if (search) {
        filter.$text = { $search: search };
      }

      // Get products with pagination
      const products = await Product.find(filter)
        .populate('created_by', 'first_name last_name email')
        .populate('updated_by', 'first_name last_name email')
        .sort({ [sort_by]: sortOrder })
        .skip(skip)
        .limit(parseInt(limit));

      // Get total count for pagination
      const total = await Product.countDocuments(filter);

      const pagination = {
        current_page: parseInt(page),
        total_pages: Math.ceil(total / parseInt(limit)),
        total_items: total,
        items_per_page: parseInt(limit),
      };

      return {
        products,
        pagination,
      };
    } catch (error) {
      log('SERVER_ERROR', 'Get products error', error);
      throw {
        statusCode: 500,
        message: 'Failed to retrieve products',
      };
    }
  }

  /**
   * Get product by ID
   */
  async getProductById(productId) {
    try {
      const product = await Product.findById(productId)
        .populate('created_by', 'first_name last_name email')
        .populate('updated_by', 'first_name last_name email');

      if (!product) {
        throw {
          statusCode: 404,
          message: 'Product not found',
        };
      }

      return { product };
    } catch (error) {
      if (error.statusCode) {
        throw error;
      }
      log('SERVER_ERROR', 'Get product by ID error', error);
      throw {
        statusCode: 500,
        message: 'Failed to retrieve product',
      };
    }
  }

  /**
   * Update product
   */
  async updateProduct(productId, updateData, userId, uploadedFiles = []) {
    try {
      const updatedData = { ...updateData, updated_by: userId };

      // Check if SKU is being updated and if it conflicts
      if (updatedData.sku) {
        const existingProduct = await Product.findOne({
          sku: updatedData.sku,
          _id: { $ne: productId },
        });
        if (existingProduct) {
          throw {
            statusCode: 409,
            message: 'Product with this SKU already exists',
          };
        }
      }

      // Get existing product to handle image updates
      const existingProduct = await Product.findById(productId);
      if (!existingProduct) {
        throw {
          statusCode: 404,
          message: 'Product not found',
        };
      }

      // Process new uploaded images
      if (uploadedFiles.length > 0) {
        const newImageUrls = uploadedFiles.map(file =>
          generateFileUrl(file.filename)
        );

        // Delete old images if replace_images is true
        if (updateData.replace_images === 'true') {
          const oldImagePaths = existingProduct.images
            .map(url => getFilePathFromUrl(url))
            .filter(Boolean);
          deleteFiles(oldImagePaths);
          updatedData.images = newImageUrls;
        } else {
          // Append new images to existing ones
          updatedData.images = [...existingProduct.images, ...newImageUrls];
        }
      }

      // Process tags and specifications
      if (updatedData.tags && typeof updatedData.tags === 'string') {
        updatedData.tags = updatedData.tags.split(',').map(tag => tag.trim());
      }

      if (
        updatedData.specifications &&
        typeof updatedData.specifications === 'string'
      ) {
        updatedData.specifications = JSON.parse(updatedData.specifications);
      }

      if (updatedData.featured) {
        updatedData.featured =
          updatedData.featured === 'true' || updatedData.featured === true;
      }

      const product = await Product.findByIdAndUpdate(productId, updatedData, {
        new: true,
        runValidators: true,
      })
        .populate('created_by', 'first_name last_name email')
        .populate('updated_by', 'first_name last_name email');

      log('INFO', 'Product updated successfully', {
        product_id: productId,
        updated_by: userId,
        new_images_count: uploadedFiles.length,
      });

      return { product };
    } catch (error) {
      if (error.statusCode) {
        throw error;
      }
      log('SERVER_ERROR', 'Update product error', error);
      throw {
        statusCode: 500,
        message: 'Failed to update product',
      };
    }
  }

  /**
   * Delete product (soft delete)
   */
  async deleteProduct(productId, userId) {
    try {
      const product = await Product.findByIdAndUpdate(
        productId,
        {
          status: 2, // Inactive
          updated_by: userId,
        },
        { new: true }
      );

      if (!product) {
        throw {
          statusCode: 404,
          message: 'Product not found',
        };
      }

      log('INFO', 'Product deleted successfully', {
        product_id: productId,
        deleted_by: userId,
      });

      return {};
    } catch (error) {
      if (error.statusCode) {
        throw error;
      }
      log('SERVER_ERROR', 'Delete product error', error);
      throw {
        statusCode: 500,
        message: 'Failed to delete product',
      };
    }
  }

  /**
   * Get product categories
   */
  async getCategories() {
    try {
      const categories = await Product.distinct('category', { status: 1 });

      return { categories };
    } catch (error) {
      log('SERVER_ERROR', 'Get categories error', error);
      throw {
        statusCode: 500,
        message: 'Failed to retrieve categories',
      };
    }
  }

  /**
   * Get product brands
   */
  async getBrands() {
    try {
      const brands = await Product.distinct('brand', { status: 1 });

      return { brands };
    } catch (error) {
      log('SERVER_ERROR', 'Get brands error', error);
      throw {
        statusCode: 500,
        message: 'Failed to retrieve brands',
      };
    }
  }
}

module.exports = new ProductService();
