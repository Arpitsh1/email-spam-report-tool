const { Schema, model } = require('mongoose');

const InboxSchema = new Schema({
  provider: { type: String, required: true }, // 'gmail','outlook','yahoo'...
  address: { type: String, required: true },
  metadata: { type: Schema.Types.Mixed }
}, { timestamps: true });

module.exports = model('Inbox', InboxSchema);
