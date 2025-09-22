import React, { useMemo, useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { createApiClient } from './api.js';
import LoginForm from './components/LoginForm.jsx';
import NotesList from './components/NotesList.jsx';

export default function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const api = useMemo(() => createApiClient(token), [token]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!token && location.pathname !== '/login') {
      navigate('/login');
    }
  }, [token, location.pathname, navigate]);

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Toaster position="top-right" />
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/notes" className="font-semibold text-slate-900">Notes SaaS</Link>
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-slate-500">{user.email} ({user.role})</span>
                <button onClick={handleLogout} className="px-3 py-2 rounded-md bg-slate-900 text-white text-sm">Logout</button>
              </>
            ) : (
              <Link to="/login" className="px-3 py-2 rounded-md bg-slate-900 text-white text-sm">Login</Link>
            )}
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/login" element={<LoginForm api={api} onAuth={({ token, user }) => { setToken(token); setUser(user); navigate('/notes'); }} />} />
          <Route path="/notes" element={<NotesList api={api} user={user} />} />
          <Route path="*" element={<div className="bg-white border border-slate-200 rounded-xl p-6">Not found</div>} />
        </Routes>
      </main>
    </div>
  );
}


