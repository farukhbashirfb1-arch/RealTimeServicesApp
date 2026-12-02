import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
export default function MyRequests() {
  const [items,setItems]=useState([]);
  useEffect(()=>{api.get('/requests').then(r=>setItems(r.data));},[]);
  return <div className="card"><h2>My Requests</h2>{!items.length && <div className="muted">No requests yet.</div>}
    {items.map(r=><div key={r._id} className="bid"><strong>{r.title}</strong><div className="muted">{r.category} • {r.status} • {new Date(r.createdAt).toLocaleDateString()}</div><p>{r.description}</p><Link to={`/requests/${r._id}`}>View details</Link></div>)}
  </div>;
}
