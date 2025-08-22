const mongoose = require('mongoose');

const { log } = require('../helpers/logs.helper');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    log('INFO', `MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    log('SERVER_ERROR', 'MongoDB connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
