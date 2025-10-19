const { Schema, model } = require('mongoose');

const TestSchema = new Schema({
  testCode: { type: String, required: true, index: true },
  userEmail: { type: String },
  status: { type: String, enum: ['running', 'complete', 'failed'], default: 'running' },
  slug: { type: String, required: true, unique: true }
}, { timestamps: true });

module.exports = model('Test', TestSchema);
