import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Reviews() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  useEffect(() => {
    const url = user.role === 'provider' ? '/requests?mine=true' : '/requests';
    api.get(url).then(r => setRequests(r.data.filter(x => x.status === 'completed')));
  }, [user.role]);
  return <div className="card"><h2>Completed Services & Reviews</h2>
    <p className="muted">{user.role === 'seeker' ? 'Completed requests you can review.' : 'Completed jobs associated with your account.'}</p>
    {!requests.length && <div className="muted">No completed requests yet.</div>}
    {requests.map(r => <div key={r._id} className="bid"><strong>{r.title}</strong><div className="muted">{r.category} • {r.status}</div><Link to={`/requests/${r._id}`}>Open Request</Link></div>)}
  </div>;
}
