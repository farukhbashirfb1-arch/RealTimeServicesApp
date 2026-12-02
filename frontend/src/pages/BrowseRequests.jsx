import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
export default function BrowseRequests() {
  const [items,setItems]=useState([]); const [q,setQ]=useState(''); const [cat,setCat]=useState('');
  useEffect(()=>{api.get('/requests?status=open').then(r=>setItems(r.data));},[]);
  const filtered=items.filter(r=>(!q||r.title.toLowerCase().includes(q.toLowerCase())||r.description.toLowerCase().includes(q.toLowerCase()))&&(!cat||r.category.toLowerCase().includes(cat.toLowerCase())));
  return <div><div className="card"><h2>Browse Open Requests</h2><div className="row"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search requests..." /><input value={cat} onChange={e=>setCat(e.target.value)} placeholder="Filter category..." /></div></div>
    <div className="grid">{filtered.map(r=><div key={r._id} className="card"><h3>{r.title}</h3><div className="muted">{r.category} • {r.address || 'Location N/A'}</div><p>{r.description}</p><Link to={`/requests/${r._id}`}><button>View & Bid</button></Link></div>)}</div></div>;
}
