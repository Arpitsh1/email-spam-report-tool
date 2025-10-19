require('dotenv').config();
const { connectDB } = require('../config/db');
const Inbox = require('../models/Inbox');

(async () => {
  await connectDB(process.env.MONGODB_URI);
  const inboxes = [
    { provider: 'gmail', address: 'your-test-gmail@example.com' },
    { provider: 'outlook', address: 'your-test-outlook@example.com' },
    { provider: 'yahoo', address: 'your-test-yahoo@example.com' },
    { provider: 'protonmail', address: 'your-test-proton@example.com' },
    { provider: 'zoho', address: 'your-test-zoho@example.com' }
  ];
  await Inbox.deleteMany({});
  await Inbox.insertMany(inboxes);
  console.log('Seeded inboxes');
  process.exit(0);
})();
