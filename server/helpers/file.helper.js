const fs = require('fs');
const path = require('path');

/**
 * Delete file from local storage
 */
const deleteFile = filePath => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error deleting file:', error);
    return false;
  }
};

/**
 * Delete multiple files
 */
const deleteFiles = filePaths => {
  const results = [];
  filePaths.forEach(filePath => {
    results.push(deleteFile(filePath));
  });
  return results;
};

/**
 * Generate file URL for client access
 */
const generateFileUrl = filename => {
  return `${process.env.HOST_URL_PREFIX || 'http://localhost:3000'}/uploads/products/${filename}`;
};

/**
 * Get file path from URL
 */
const getFilePathFromUrl = url => {
  if (!url) return null;
  const filename = path.basename(url);
  return path.join(__dirname, '../uploads/products', filename);
};

module.exports = {
  deleteFile,
  deleteFiles,
  generateFileUrl,
  getFilePathFromUrl,
};
