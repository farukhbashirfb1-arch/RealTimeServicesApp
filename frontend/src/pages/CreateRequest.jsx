import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function CreateRequest() {
  const { user } = useAuth(); const nav = useNavigate();
  const [categories, setCategories] = useState([]);
  const [f, setF] = useState({ category: 'Plumbing', title: '', description: '', address: '', lat: 31.5204, lng: 74.3587, budgetMin: 1000, budgetMax: 5000 });
  const [err, setErr] = useState('');

  useEffect(() => {
    api.get('/categories').then(r => {
      const active = (r.data || []).filter(c => c.active !== false);
      setCategories(active);
      if (active.length) setF(prev => ({ ...prev, category: active.some(c => c.name === prev.category) ? prev.category : active[0].name }));
    }).catch(() => {});
  }, []);

  if (user.role !== 'seeker') return <div className="card">Only seekers can create requests.</div>;
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async e => {
    e.preventDefault();
    setErr('');
    const budgetMin = Number(f.budgetMin);
    const budgetMax = Number(f.budgetMax);
    const lat = Number(f.lat);
    const lng = Number(f.lng);
    if (!Number.isFinite(budgetMin) || !Number.isFinite(budgetMax) || budgetMin < 0 || budgetMax < budgetMin) {
      setErr('Please enter a valid budget range (min <= max).');
      return;
    }
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      setErr('Please enter valid latitude and longitude.');
      return;
    }
    try {
      await api.post('/requests', { ...f, location: { lat, lng }, budgetMin, budgetMax });
      nav('/my-requests');
    } catch (e) { setErr(e.response?.data?.message || e.message); }
  };
  return <div className="card"><h2>Create Service Request</h2><form onSubmit={submit}>
    {categories.length > 0 ? (
      <select value={f.category} onChange={set('category')} required>
        {categories.map(c => <option key={c._id || c.name} value={c.name}>{c.name}</option>)}
      </select>
    ) : (
      <input value={f.category} onChange={set('category')} placeholder="Category" required />
    )}
    <input value={f.title} onChange={set('title')} placeholder="Title" required />
    <textarea value={f.description} onChange={set('description')} placeholder="Description" required />
    <input value={f.address} onChange={set('address')} placeholder="Address / area" />
    <div className="row"><input type="number" step="any" value={f.lat} onChange={set('lat')} placeholder="Latitude" /><input type="number" step="any" value={f.lng} onChange={set('lng')} placeholder="Longitude" /></div>
    <div className="row"><input type="number" min="0" value={f.budgetMin} onChange={set('budgetMin')} placeholder="Budget min" /><input type="number" min="0" value={f.budgetMax} onChange={set('budgetMax')} placeholder="Budget max" /></div>
    {err && <div className="error">{err}</div>}<button type="submit">Post Request</button></form></div>;
}
