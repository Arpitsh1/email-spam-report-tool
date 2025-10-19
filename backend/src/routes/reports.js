const express = require('express');
const router = express.Router();
const Test = require('../models/Test');
const TestResult = require('../models/TestResult');
const mongoose = require('mongoose');

// ✅ Fetch report by slug
router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    console.log('Incoming slug:', slug);

    const test = await Test.findOne({ slug }).lean();
    console.log('Found test:', test);

    if (!test) {
      return res.status(404).json({ error: 'not found' });
    }

    // Fetch all test results for this test
    const results = await TestResult.find({ test: new mongoose.Types.ObjectId(test._id) }).lean();
    console.log('Results found:', results.length);

    res.json({ test, results });
  } catch (err) {
    console.error('Report fetch error:', err);
    res.status(500).json({ error: 'failed to fetch report', details: err.message });
  }
});

// ✅ Test email sending via SendGrid
router.post('/send', async (req, res) => {
  const sg = require('@sendgrid/mail');
  sg.setApiKey(process.env.SENDGRID_API_KEY);

  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email required' });
    }

    await sg.send({
      to: email,
      from: process.env.FROM_EMAIL,
      subject: 'Test email from ESR',
      text: 'Test email sent successfully.',
    });

    console.log('Email sent to', email);
    res.json({ success: true, message: 'Email sent' });
  } catch (err) {
    console.error('SendGrid error:', err.response?.body || err.message || err);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: err.message,
    });
  }
});

module.exports = router;
