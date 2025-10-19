const Inbox = require('../models/Inbox');
const TestResult = require('../models/TestResult');
const { findMessageByTestCode: findGmail } = require('./gmailClient');
const { findMessageByTestCode: findOutlook } = require('./outlookClient');

const POLL_TIMEOUT_MS = Number(process.env.POLL_TIMEOUT_MS || 180000);
const POLL_INTERVAL_MS = Number(process.env.POLL_INTERVAL_MS || 8000);

async function pollProviders(testId, testCode) {
  const inboxes = await Inbox.find().lean();
  const pending = inboxes.map(i => ({ ...i, result: null }));

  const start = Date.now();
  while (Date.now() - start < POLL_TIMEOUT_MS) {
    for (const p of pending) {
      if (p.result) continue;
      try {
        if (/gmail/i.test(p.provider)) {
          const r = await findGmail(testCode);
          if (r) p.result = r;
        } else if (/outlook|microsoft/i.test(p.provider)) {
          const r = await findOutlook(testCode);
          if (r) p.result = r;
        }
      } catch (err) {
        console.error('poll error', p.address, err.message || err);
      }
    }
    if (pending.every(p => p.result)) break;
    await new Promise(r => setTimeout(r, POLL_INTERVAL_MS));
  }

  await Promise.all(pending.map(async (p) => {
    const received = !!p.result;
    const folder = p.result?.folder || null;
    const messageId = p.result?.messageId || null;
    await TestResult.create({
      test: testId,
      inbox: p._id,
      received,
      folder,
      messageId,
      raw: p.result || {}
    });
  }));

  return pending.map(p => ({ inboxId: p._id, address: p.address, result: p.result || null }));
}

module.exports = { pollProviders };
