import React from 'react';
export default function InboxRow({ provider, address }) {
  return (
    <div className="flex justify-between border p-3 rounded-lg bg-white shadow-sm">
      <div>
        <div className="font-medium">{provider}</div>
        <div className="text-sm text-gray-600">{address}</div>
      </div>
      <div className="flex items-center space-x-2">
        <button className="text-sm text-blue-600" onClick={() => navigator.clipboard.writeText(address)}>Copy</button>
      </div>
    </div>
  );
}
