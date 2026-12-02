import { useEffect, useState } from 'react';
import api from '../api/client';
export default function AdminReviews() {
  const [items,setItems]=useState([]);
  useEffect(()=>{api.get('/admin/reviews').then(r=>setItems(r.data)).catch(()=>{});},[]);
  return <div className="card"><h2>Reviews Management</h2>
    <table className="simple"><thead><tr><th>Request</th><th>Seeker</th><th>Provider</th><th>Rating</th><th>Comment</th></tr></thead><tbody>
      {items.map(r=><tr key={r._id}><td>{r.request?.title}</td><td>{r.seeker?.name}</td><td>{r.provider?.name}</td><td>{r.rating}/5</td><td>{r.comment}</td></tr>)}
      {!items.length && <tr><td colSpan="5" className="muted">No reviews yet.</td></tr>}
    </tbody></table></div>;
}
