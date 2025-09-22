import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function LoginForm({ api, onAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api.login(email, password);
      onAuth({ token: data.token, user: data.user });
      toast.success('Welcome back!');
    } catch (err) {
      const msg = err.response?.data?.error || 'Login failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100">
          <h1 className="text-lg font-semibold">Login</h1>
        </div>
        <div className="p-6">
          {error && <div className="mb-3 text-sm text-red-700 bg-red-100 border border-red-200 rounded-md px-3 py-2">{error}</div>}
          <form onSubmit={submit} className="space-y-3">
            <div>
              <label className="text-sm text-slate-600">Email</label>
              <input className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@acme.test" />
            </div>
            <div>
              <label className="text-sm text-slate-600">Password</label>
              <input type="password" className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-slate-900 text-white rounded-md py-2">
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
          <div className="text-sm text-slate-500 mt-3">
            Demo: admin@acme.test, user@acme.test, admin@globex.test, user@globex.test
          </div>
        </div>
      </div>
    </div>
  );
}


