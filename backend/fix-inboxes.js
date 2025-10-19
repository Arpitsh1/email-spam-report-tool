require('dotenv').config();
const mongoose = require('mongoose');
const TestResult = require('./models/TestResult');
const Inbox = require('./models/Inbox');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/esr';

const testInboxes = [
  { email: 'gmail-test@example.com' },
  { email: 'outlook-test@example.com' },
  { email: 'yahoo-test@example.com' },
  { email: 'protonmail-test@example.com' },
  { email: 'icloud-test@example.com' },
];

(async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Insert test inboxes if they don't already exist
    for (const inbox of testInboxes) {
      const existing = await Inbox.findOne({ email: inbox.email });
      if (!existing) {
        await Inbox.create(inbox);
        console.log('Inserted inbox:', inbox.email);
      }
    }

    // Fetch all inboxes
    const inboxes = await Inbox.find();
    const inboxMap = {};
    inboxes.forEach(i => (inboxMap[i.email] = i._id));

    // Update TestResult documents to reference proper inbox _id
    const results = await TestResult.find();
    for (const r of results) {
      if (typeof r.inbox === 'string' && inboxMap[r.inbox]) {
        r.inbox = inboxMap[r.inbox];
        await r.save();
        console.log(`Updated TestResult ${r._id} to reference inbox ${r.inbox}`);
      }
    }

    console.log('All inboxes and test results fixed.');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
