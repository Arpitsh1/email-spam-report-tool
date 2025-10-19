const sg = require('@sendgrid/mail');
const Test = require('../models/Test');
const TestResult = require('../models/TestResult');

sg.setApiKey(process.env.SENDGRID_API_KEY);

async function sendReportEmail(userEmail, slug) {
  const test = await Test.findOne({ slug }).lean();
  if (!test || !userEmail) return;
  const rows = await TestResult.find({ test: test._id }).populate('inbox').lean();

  const items = rows.map(r => `<li>${r.inbox.address} — ${r.received ? r.folder : 'Not received'}</li>`).join('');
  const reportUrl = `${process.env.FRONTEND_URL}/reports/${slug}`;
  const html = `<h3>Email Deliverability Report</h3>
    <p>Test code: <b>${test.testCode}</b></p>
    <ul>${items}</ul>
    <p>Full report: <a href="${reportUrl}">${reportUrl}</a></p>`;

  await sg.send({
    to: userEmail,
    from: process.env.FROM_EMAIL,
    subject: 'Your deliverability report',
    html
  });
}

module.exports = { sendReportEmail };
