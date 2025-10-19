const axios = require('axios');

async function getAccessTokenFromRefresh() {
  const params = new URLSearchParams();
  params.append('client_id', process.env.MICROSOFT_CLIENT_ID);
  params.append('scope', 'https://graph.microsoft.com/.default offline_access');
  params.append('refresh_token', process.env.MICROSOFT_REFRESH_TOKEN);
  params.append('grant_type', 'refresh_token');
  params.append('client_secret', process.env.MICROSOFT_CLIENT_SECRET);

  const url = `https://login.microsoftonline.com/${process.env.MICROSOFT_TENANT_ID}/oauth2/v2.0/token`;
  const res = await axios.post(url, params.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
  return res.data.access_token;
}

async function findMessageByTestCode(testCode) {
  const token = await getAccessTokenFromRefresh();
  const url = `https://graph.microsoft.com/v1.0/me/messages?$search="${encodeURIComponent(testCode)}"&$top=5`;
  const res = await axios.get(url, { headers: { Authorization: `Bearer ${token}`, 'ConsistencyLevel': 'eventual' } });
  const messages = res.data.value || [];
  if (!messages.length) return null;
  const m = messages[0];
  let folder = 'Other';
  if (m.parentFolderId) {
    const fld = await axios.get(`https://graph.microsoft.com/v1.0/me/mailFolders/${m.parentFolderId}`, { headers: { Authorization: `Bearer ${token}` }});
    folder = fld.data.displayName || 'Other';
  }
  const folderNormalized = /junk|spam/i.test(folder) ? 'Spam' : (/inbox/i.test(folder) ? 'Inbox' : folder);
  return { messageId: m.id, subject: m.subject, folder: folderNormalized, receivedDateTime: m.receivedDateTime };
}

module.exports = { findMessageByTestCode };
