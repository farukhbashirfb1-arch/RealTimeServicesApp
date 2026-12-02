import { useEffect, useState } from 'react';
import api from '../api/client';
export default function AdminBids() {
  const [items,setItems]=useState([]);
  useEffect(()=>{api.get('/admin/bids').then(r=>setItems(r.data));},[]);
  return <div className="card"><h2>All Bids</h2>
    <table className="simple"><thead><tr><th>Request</th><th>Provider</th><th>Amount</th><th>Status</th></tr></thead><tbody>
      {items.map(b=><tr key={b._id}><td>{b.request?.title}</td><td>{b.provider?.name}</td><td>Rs {b.amount}</td><td><span className="badge">{b.status}</span></td></tr>)}
    </tbody></table></div>;
}
