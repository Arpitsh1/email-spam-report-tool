const { Schema, model } = require('mongoose');

const TestResultSchema = new Schema({
  test: { type: Schema.Types.ObjectId, ref: 'Test', required: true },
  inbox: { type: Schema.Types.ObjectId, ref: 'Inbox', required: true },
  received: { type: Boolean, default: false },
  folder: { type: String, default: null },
  messageId: { type: String, default: null },
  raw: { type: Schema.Types.Mixed }
}, { timestamps: true });

module.exports = model('TestResult', TestResultSchema);
