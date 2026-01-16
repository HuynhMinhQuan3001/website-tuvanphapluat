import React from 'react';
import { useNavigate } from 'react-router-dom';

export function DebugInfo() {
  const navigate = useNavigate();

  const userStr = localStorage.getItem('user');
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');

  let user = null;
  try {
    user = userStr ? JSON.parse(userStr) : null;
  } catch (e) {
    console.error('Error parsing user:', e);
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-300 rounded-lg p-4 shadow-lg max-w-sm z-50">
      <h4 className="font-bold text-gray-900 mb-2">Debug Info</h4>
      <div className="text-xs space-y-1">
        <div>
          <strong>Username:</strong> {username || 'null'}
        </div>
        <div>
          <strong>User:</strong> {user ? JSON.stringify(user) : 'null'}
        </div>
        <div>
          <strong>Token:</strong> {token ? 'Present' : 'Not present'}
        </div>
        <div>
          <strong>Is Admin:</strong> {user?.username === 'admin' ? 'Yes' : 'No'}
        </div>
      </div>
      <button
        onClick={() => navigate('/admin')}
        className="mt-2 px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
      >
        Test Admin Route
      </button>
    </div>
  );
}