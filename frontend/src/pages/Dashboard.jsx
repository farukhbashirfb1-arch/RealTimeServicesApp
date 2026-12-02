import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [err, setErr] = useState('');
  useEffect(() => {
    if (user?.role === 'admin') return;
    api.get('/requests').then(r => setRequests(r.data)).catch(e => setErr(e.response?.data?.message || e.message));
  }, [user?.role]);
  if (user.role === 'admin') return <Navigate to="/admin" replace />;
  const quick = user.role === 'seeker'
    ? [['/create-request', 'Create Request'], ['/my-requests', 'My Requests'], ['/providers', 'Find Providers'], ['/categories', 'Categories']]
    : [['/browse-requests', 'Browse Requests'], ['/my-bids', 'My Bids'], ['/categories', 'Categories'], ['/profile', 'My Profile']];
  return <div>
    <div className="card"><h2>{user.role === 'seeker' ? 'Service Seeker Dashboard' : 'Service Provider Dashboard'}</h2>
      <p className="muted">MERN marketplace with bidding, ranking by price/rating/proximity, and location-aware discovery.</p>
      <div className="grid">{quick.map(([to, label]) => <Link key={to} to={to} className="card quick"><h3>{label}</h3><div className="muted">Open {label.toLowerCase()}</div></Link>)}</div>
    </div>
    <div className="card"><h3>Recent Requests</h3>{err && <div className="error">{err}</div>}
    <div className="grid">{requests.slice(0, 6).map(r => <div key={r._id} className="card">
      <h3>{r.title}</h3><div className="muted">{r.category} • {r.status}</div><p>{r.description}</p>
      <div className="muted">{r.address || 'No address'}</div><Link to={`/requests/${r._id}`}><button>Open</button></Link>
    </div>)}</div></div>
  </div>;
}
