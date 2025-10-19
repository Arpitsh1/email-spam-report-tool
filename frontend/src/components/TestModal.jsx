import React from 'react';
export default function TestModal({ testCode, reportUrl, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-lg">
        <h2 className="text-xl font-semibold mb-2">Test Started</h2>
        <p className="text-gray-700 mb-3">Include this code in your email subject or body:</p>
        <div className="bg-gray-100 border p-2 rounded text-center font-mono text-lg mb-4">{testCode}</div>
        <p className="text-gray-700 mb-4">Your report will be ready in a few minutes. We will email the report to you and it's available at the link below.</p>
        <p className="mb-4"><a href={reportUrl} className="text-blue-600 underline">{reportUrl}</a></p>
        <div className="flex justify-end">
          <button onClick={onClose} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Close</button>
        </div>
      </div>
    </div>
  );
}
