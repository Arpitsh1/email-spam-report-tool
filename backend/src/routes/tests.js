const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const generateTestCode = require('../lib/generateTestCode');
const Test = require('../models/Test');
const { pollProviders } = require('../lib/poller');
const { sendReportEmail } = require('../lib/sendReport');

router.post('/start', async (req, res) => {
  const { userEmail } = req.body;
  if (!userEmail) return res.status(400).json({ error: 'userEmail required' });

  const testCode = generateTestCode();
  const slug = uuidv4().slice(0, 8);
  const t = await Test.create({ testCode, userEmail, status: 'running', slug });

  (async () => {
    try {
      await pollProviders(t._id, testCode);
      await Test.findByIdAndUpdate(t._id, { status: 'complete' });
      await sendReportEmail(userEmail, slug);
    } catch (err) {
      console.error('background worker failed', err);
      await Test.findByIdAndUpdate(t._id, { status: 'failed' });
    }
  })();

  res.json({ id: t._id, testCode, slug, reportUrl: `${process.env.FRONTEND_URL}/reports/${slug}` });
});

module.exports = router;
