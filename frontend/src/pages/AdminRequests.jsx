import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
export default function AdminRequests() {
  const [items,setItems]=useState([]);
  useEffect(()=>{api.get('/admin/requests').then(r=>setItems(r.data));},[]);
  return <div className="card"><h2>All Requests</h2>
    <table className="simple"><thead><tr><th>Title</th><th>Seeker</th><th>Status</th><th>Provider</th><th></th></tr></thead><tbody>
      {items.map(r=><tr key={r._id}><td>{r.title}</td><td>{r.seeker?.name}</td><td><span className="badge">{r.status}</span></td><td>{r.selectedProvider?.name||'-'}</td><td><Link to={`/requests/${r._id}`}>View</Link></td></tr>)}
    </tbody></table></div>;
}
