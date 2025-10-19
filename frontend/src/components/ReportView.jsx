import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function ReportView() {
  const { slug } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReport() {
      try {
        const res = await axios.get(`/api/reports/${slug}`);
        setReport(res.data);
      } catch (e) {
        console.error(e);
        alert('Failed to load report');
      } finally { setLoading(false); }
    }
    fetchReport();
  }, [slug]);

  if (loading) return <div className="p-10 text-center">Loading report...</div>;
  if (!report) return <div className="p-10 text-center">No report found</div>;

  const total = report.results.length;
  const inboxCount = report.results.filter(r => r.received).length;
  const score = Math.round((inboxCount / total) * 100);

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-4">Deliverability Report</h1>
      <p className="text-gray-600 mb-2">Test Code: <b>{report.test.testCode}</b></p>
      <div className="mb-6">
        <span className="text-lg font-semibold">Score:</span>
        <span className="ml-2 text-green-600 font-bold">{score}%</span>
      </div>
      <div className="space-y-3">
        {report.results.map((r, idx) => (
          <div key={idx} className="border rounded-lg p-3 bg-white shadow-sm flex justify-between">
            <div>
              <div className="font-medium">{r.inbox.address}</div>
              <div className="text-sm text-gray-600">{r.inbox.provider}</div>
            </div>
            <div className={r.received ? (r.folder === 'Inbox' ? 'text-green-600' : 'text-yellow-600') : 'text-red-600'}>
              {r.received ? r.folder : 'Not Received'}
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href={`/api/reports/${slug}/pdf`} target="_blank" rel="noreferrer" className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700">Download PDF</a>
      </div>
    </div>
  );
}
