import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Analytics() {
  const { user } = useAuth();
  const [data, setData] = useState({ requests: [], openRequests: [], bids: [] });

  useEffect(() => {
    if (user.role === 'provider') {
      Promise.all([api.get('/requests?mine=true'), api.get('/requests?status=open'), api.get('/bids/mine')])
        .then(([mine, open, bids]) => setData({ requests: mine.data, openRequests: open.data, bids: bids.data || [] }));
    } else {
      api.get('/requests').then(r => setData({ requests: r.data, openRequests: r.data.filter(x => x.status === 'open'), bids: [] }));
    }
  }, [user.role]);

  const total = data.requests.length;
  const completed = data.requests.filter(r => r.status === 'completed').length;
  const open = data.openRequests.length;
  return <div><div className="card"><h2>Analytics</h2><p className="muted">Role-based performance summary.</p></div>
    <div className="grid">
      <div className="card"><div className="muted">{user.role === 'provider' ? 'Assigned / Completed Jobs' : 'Total Requests'}</div><h2>{total}</h2></div>
      <div className="card"><div className="muted">{user.role === 'provider' ? 'Open Marketplace Requests' : 'Open'}</div><h2>{open}</h2></div>
      <div className="card"><div className="muted">Completed</div><h2>{completed}</h2></div>
      {user.role === 'provider' && <div className="card"><div className="muted">My Bids</div><h2>{data.bids.length}</h2></div>}
    </div></div>;
}
