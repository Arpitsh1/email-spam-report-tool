const crypto = require('crypto');
module.exports = function generateTestCode() {
  return crypto.randomBytes(6).toString('hex').toUpperCase(); // 12 hex chars
};
