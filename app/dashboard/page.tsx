'use client';

import { useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;
    
    setLoading(true);
    try {
      const res = await axios.post('https://lros-backend-slgg.onrender.com/chat', {
        message: message
      });
      setResponse(res.data.response);
    } catch (err) {
      console.error(err);
      setResponse('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">LROS Executive Dashboard</h1>
          <p className="text-gray-400">Real‑time telemetry & governance</p>
        </div>

        {/* Chat Section */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">AI Assistant</h2>
          <div className="flex gap-4">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type your message here..."
              className="flex-1 p-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50"
            >
              {loading ? 'Thinking...' : 'Send'}
            </button>
          </div>
          
          {response && (
            <div className="mt-6 p-4 bg-gray-700 rounded-lg">
              <p className="text-blue-400 text-sm mb-2">AI Response:</p>
              <p className="text-white whitespace-pre-wrap">{response}</p>
            </div>
          )}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Total Assets Under Management</p>
            <p className="text-white text-2xl font-bold">₱ 142.8M</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Active Partners</p>
            <p className="text-white text-2xl font-bold">12</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Pending Distributions</p>
            <p className="text-white text-2xl font-bold">₱ 1.2M</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">System Uptime</p>
            <p className="text-white text-2xl font-bold">99.97%</p>
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Recent Audit Logs</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 border-b border-gray-700">
                <th className="pb-2">Timestamp</th>
                <th className="pb-2">User</th>
                <th className="pb-2">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-700">
                <td className="py-2 text-gray-300">2026-03-25 10:00</td>
                <td className="py-2 text-gray-300">safemed@lros.com</td>
                <td className="py-2 text-gray-300">Login</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="py-2 text-gray-300">2026-03-25 09:45</td>
                <td className="py-2 text-gray-300">partner@adipolabs.com</td>
                <td className="py-2 text-gray-300">File upload</td>
              </tr>
              <tr>
                <td className="py-2 text-gray-300">2026-03-25 09:30</td>
                <td className="py-2 text-gray-300">team@lros.com</td>
                <td className="py-2 text-gray-300">Contract simulation</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}