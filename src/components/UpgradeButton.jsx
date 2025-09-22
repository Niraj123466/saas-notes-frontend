import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function UpgradeButton({ api, tenantSlug, visible }) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!visible) return null;

  const upgrade = async () => {
    setMessage('');
    setError('');
    setLoading(true);
    try {
      const res = await api.upgradeTenant(tenantSlug);
      const msg = res.message || 'Upgraded to PRO';
      setMessage(msg);
      toast.success(msg);
    } catch (e) {
      const msg = e.response?.data?.error || 'Upgrade failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-3">
      <button onClick={upgrade} disabled={loading} className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-md px-4 py-2">
        {loading ? 'Upgrading...' : 'Upgrade to Pro'}
      </button>
      {message && <div className="mt-2 text-sm text-emerald-700 bg-emerald-100 border border-emerald-200 rounded-md px-3 py-2">{message}</div>}
      {error && <div className="mt-2 text-sm text-red-700 bg-red-100 border border-red-200 rounded-md px-3 py-2">{error}</div>}
    </div>
  );
}


