import React, { useState } from 'react';
import axios from 'axios';
import TestModal from './components/TestModal';
import InboxRow from './components/InboxRow';

export default function App() {
  const [userEmail, setUserEmail] = useState('');
  const [testCode, setTestCode] = useState(null);
  const [reportUrl, setReportUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const inboxes = [
    { provider: 'Gmail', address: 'your-test-gmail@example.com' },
    { provider: 'Outlook', address: 'your-test-outlook@example.com' },
    { provider: 'Yahoo', address: 'your-test-yahoo@example.com' },
    { provider: 'ProtonMail', address: 'your-test-proton@example.com' },
    { provider: 'Zoho', address: 'your-test-zoho@example.com' }
  ];

  async function startTest() {
    if (!userEmail) { alert('Enter your email'); return; }
    setLoading(true);
    try {
      const res = await axios.post('/api/tests/start', { userEmail });
      setTestCode(res.data.testCode);
      setReportUrl(res.data.reportUrl);
      setShowModal(true);
    } catch (e) {
      console.error(e);
      alert('Failed to start test: ' + (e.response?.data?.error || e.message));
    } finally { setLoading(false); }
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-4 text-center">Email Spam Report Tool</h1>
      <p className="text-gray-600 mb-6 text-center">
        Send a test email to these inboxes with your unique code to check deliverability.
      </p>
      <div className="space-y-3 mb-8">
        {inboxes.map((i, idx) => <InboxRow key={idx} provider={i.provider} address={i.address} />)}
      </div>
      <div className="flex flex-col items-center">
        <input type="email" placeholder="Your email address" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} className="border rounded-md p-2 w-full max-w-sm mb-3" />
        <button onClick={startTest} disabled={loading} className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Starting...' : 'Start Test'}
        </button>
      </div>
      {showModal && <TestModal testCode={testCode} reportUrl={reportUrl} onClose={() => setShowModal(false)} />}
    </div>
  );
}
