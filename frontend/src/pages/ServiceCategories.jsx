import { useEffect, useState } from 'react';
import api from '../api/client';

export default function ServiceCategories() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  useEffect(() => {
    api.get('/categories')
      .then(r => setCats((r.data || []).filter(c => c.active !== false)))
      .catch(e => setErr(e.response?.data?.message || e.message))
      .finally(() => setLoading(false));
  }, []);

  return <div>
    <div className="card"><h2>Service Categories</h2><p className="muted">Active service categories managed in the marketplace.</p></div>
    {err && <div className="error">{err}</div>}
    {loading && <div className="card">Loading categories...</div>}
    {!loading && !err && !cats.length && <div className="card muted">No categories available yet.</div>}
    <div className="grid">{cats.map(c => <div key={c._id || c.name} className="card"><h3>{c.name}</h3><p>{c.description || 'Service category'}</p></div>)}</div>
  </div>;
}
