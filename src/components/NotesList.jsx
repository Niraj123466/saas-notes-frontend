import React, { useEffect, useState } from 'react';
import UpgradeButton from './UpgradeButton.jsx';
import toast from 'react-hot-toast';

export default function NotesList({ api, user }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      setError('');
      const data = await api.listNotes();
      setNotes(data);
    } catch (e) {
      const msg = e.response?.data?.error || 'Failed to load notes';
      setError(msg);
      toast.error(msg);
    }
  };

  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.createNote(title, content);
      setTitle('');
      setContent('');
      await load();
    } catch (e) {
      const msg = e.response?.data?.error || 'Create failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id) => {
    try {
      await api.deleteNote(id);
      await load();
    } catch (e) {
      const msg = e.response?.data?.error || 'Delete failed';
      setError(msg);
      toast.error(msg);
    }
  };

  const hitFreeLimit = error.toLowerCase().includes('free plan limit');

  const tenantSlugFromUser = () => {
    // Demo-only heuristic: from email domain before .test (e.g., admin@acme.test -> acme)
    if (!user?.email) return '';
    const match = user.email.match(/@(.*)\.test$/);
    return match ? match[1] : '';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Your Notes</h2>
      </div>
      {error && <div className="mt-3 text-sm text-red-700 bg-red-100 border border-red-200 rounded-md px-3 py-2">{error}</div>}

      <form onSubmit={create} className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <input className="border border-slate-300 rounded-md px-3 py-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="border border-slate-300 rounded-md px-3 py-2 md:col-span-2" placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />
        <div className="md:col-span-3">
          <button type="submit" disabled={loading} className="bg-slate-900 text-white rounded-md px-4 py-2">
            {loading ? 'Creating...' : 'Create Note'}
          </button>
        </div>
      </form>

      {hitFreeLimit && user?.role === 'ADMIN' && (
        <UpgradeButton api={api} tenantSlug={tenantSlugFromUser()} visible={true} />
      )}

      {notes.length === 0 && <p className="text-slate-500 mt-6">No notes yet.</p>}
      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((n) => (
          <div key={n.id} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-medium">{n.title}</div>
                <div className="text-sm text-slate-600">{n.content}</div>
              </div>
              <button className="px-3 py-1.5 rounded-md bg-slate-800 text-white text-sm" onClick={() => remove(n.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


