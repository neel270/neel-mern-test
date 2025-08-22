require('module-alias/register');

const path = require('path');

const compression = require('compression');
const cors = require('cors');
const dotenv = require('dotenv');
const express = require('express');
const { ValidationError } = require('express-validation');
const morgan = require('morgan');

const connectDB = require('./config/database');
const { log } = require('./helpers/logs.helper');
const response = require('./helpers/response.helper');
const routes = require('./routes/routes');

global._ = require('lodash');

// Load environment variables
dotenv.config({ path: './.env' });

// Connect to MongoDB
connectDB();

// Removed i18next localization
const clusteringApp = () => {
  const app = express();

  log('INFO', 'Initializing middleware');

  // Enable CORS
  app.use(cors());

  // Support large payloads for form data
  app.use(express.urlencoded({ extended: true, limit: '5120mb' }));

  // HTTP request logger
  app.use(morgan('combined'));

  // Enable response compression
  app.use(compression());

  // Serve static files from uploads directory
  app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

  // Register application routes
  log('INFO', 'Registering application routes');
  routes(app);
  // Fallback for unmatched routes
  // Global error handler
  app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    log('SERVER_ERROR', 'Unhandled error occurred', {
      error: err,
      statusCode,
    });
    if (err instanceof ValidationError) {
      const errorDetails = err.details;
      let errorMessage = 'Validation Error';

      if (errorDetails.body) {
        errorMessage =
          errorDetails.body[0]?.message || 'Validation Error in Body';
      } else if (errorDetails.query) {
        errorMessage =
          errorDetails.query[0]?.message || 'Validation Error in Query';
      } else if (errorDetails.params) {
        errorMessage =
          errorDetails.params[0]?.message || 'Validation Error in Params';
      }

      log('VALIDATION_ERROR', errorMessage, errorDetails);
      return response.errorResponse(req, res, errorMessage);
    }

    if (err.name === 'UnauthorizedError') {
      log('AUTH_ERROR', 'Unauthorized access', {
        message: err.message,
        statusCode,
      });
      return res.status(statusCode).send({ message: err.message, data: {} });
    }

    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      log('SYNTAX_ERROR', 'Invalid JSON received', { error: err.message });
      return response.errorResponse(req, res, 'Invalid JSON', {}, statusCode);
    }

    if (!err) {
      next();
    }
    log('UNKNOWN_ERROR', 'Unexpected error reached final fallback', err);
    return res.status(statusCode).json(err);
  });

  log('INFO', 'App initialized successfully and ready to run');
  return app;
};
module.exports = {
  clusteringApp,
};
