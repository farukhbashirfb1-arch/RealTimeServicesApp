import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
export default function MyBids() {
  const [bids,setBids]=useState([]);
  useEffect(()=>{api.get('/bids/mine').then(r=>setBids(r.data));},[]);
  return <div className="card"><h2>My Bids</h2>{!bids.length && <div className="muted">No bids yet.</div>}
    {bids.map(b=><div key={b._id} className="bid"><strong>{b.request?.title}</strong><div className="muted">Rs {b.amount} • {b.status}</div><p>{b.proposal}</p><Link to={`/requests/${b.request?._id}`}>View Request</Link></div>)}
  </div>;
}
