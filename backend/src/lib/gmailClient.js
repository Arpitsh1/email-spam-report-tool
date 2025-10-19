const { google } = require('googleapis');

function getOAuth2Client() {
  const oAuth2 = new google.auth.OAuth2(
    process.env.GMAIL_CLIENT_ID,
    process.env.GMAIL_CLIENT_SECRET,
    process.env.GMAIL_REDIRECT_URI
  );
  oAuth2.setCredentials({ refresh_token: process.env.GMAIL_REFRESH_TOKEN });
  return oAuth2;
}

async function findMessageByTestCode(testCode) {
  const auth = getOAuth2Client();
  const gmail = google.gmail({ version: 'v1', auth });
  const q = `"${testCode}"`;
  try {
    const res = await gmail.users.messages.list({ userId: 'me', q, maxResults: 5 });
    if (!res.data.messages || res.data.messages.length === 0) return null;
    const msg = res.data.messages[0];
    const full = await gmail.users.messages.get({ userId: 'me', id: msg.id, format: 'metadata' });
    const labelIds = full.data.labelIds || [];
    let folder = 'Other';
    if (labelIds.includes('SPAM')) folder = 'Spam';
    else if (labelIds.includes('INBOX') && labelIds.includes('CATEGORY_PROMOTIONS')) folder = 'Promotions';
    else if (labelIds.includes('INBOX')) folder = 'Inbox';
    return {
      messageId: msg.id,
      snippet: full.data.snippet,
      labelIds,
      folder,
      internalDate: full.data.internalDate ? Number(full.data.internalDate) : null
    };
  } catch (e) {
    console.error('gmail find error', e.message || e);
    throw e;
  }
}

module.exports = { findMessageByTestCode };
