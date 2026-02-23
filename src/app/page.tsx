'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Home() {
  const [status, setStatus] = useState<'loading' | 'connected' | 'error'>('loading');
  const [users, setUsers] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      const { data, error } = await supabase.from('users').select('*').limit(5);

      if (error) {
        // Table doesn't exist yet
        if (error.code === '42P01') {
          setError('Table users not found. Please execute supabase-schema.sql in Supabase Dashboard');
          setStatus('error');
        } else {
          setError(error.message);
          setStatus('error');
        }
      } else {
        setUsers(data || []);
        setStatus('connected');
      }
    } catch (err: any) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">
          🚀 Test App - Supabase + Vercel
        </h1>

        {/* Connection Status */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Connection Status</h2>
          <div className="flex items-center gap-3">
            {status === 'loading' && (
              <>
                <div className="w-4 h-4 rounded-full bg-yellow-400 animate-pulse"></div>
                <span className="text-yellow-600">Connecting to Supabase...</span>
              </>
            )}
            {status === 'connected' && (
              <>
                <div className="w-4 h-4 rounded-full bg-green-400"></div>
                <span className="text-green-600 font-semibold">Connected to Supabase ✅</span>
              </>
            )}
            {status === 'error' && (
              <>
                <div className="w-4 h-4 rounded-full bg-red-400"></div>
                <span className="text-red-600 font-semibold">Connection Error ❌</span>
              </>
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-red-800 mb-2">Error Details</h3>
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Users List */}
        {status === 'connected' && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Users in Database ({users.length})
            </h2>
            {users.length === 0 ? (
              <p className="text-gray-500">No users found. Database is empty.</p>
            ) : (
              <div className="space-y-3">
                {users.map((user) => (
                  <div key={user.id} className="border border-gray-200 rounded p-3">
                    <p className="font-semibold text-gray-800">{user.email}</p>
                    <p className="text-sm text-gray-500">ID: {user.id}</p>
                    {user.name && <p className="text-sm text-gray-600">Name: {user.name}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Info Card */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Project Info</h2>
          <div className="space-y-2 text-gray-700">
            <p><strong>Framework:</strong> Next.js 15</p>
            <p><strong>Database:</strong> Supabase (PostgreSQL)</p>
            <p><strong>Deployment:</strong> Vercel</p>
            <p><strong>Status:</strong> Ready for deployment</p>
          </div>
        </div>
      </div>
    </main>
  );
}
