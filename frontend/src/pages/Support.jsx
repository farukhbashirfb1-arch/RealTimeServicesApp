import { useEffect, useState } from 'react';
import api from '../api/client';
import { useToast } from '../components/Toast';
export default function Support() {
  const [items,setItems]=useState([]); const [f,setF]=useState({subject:'',message:'',priority:'medium'}); const toast=useToast();
  const load=()=>api.get('/tickets').then(r=>setItems(r.data));
  useEffect(load,[]);
  const submit=async e=>{e.preventDefault(); await api.post('/tickets',f); setF({subject:'',message:'',priority:'medium'}); toast.push('Ticket submitted'); load();};
  return <div><div className="card"><h2>Support / Help Center</h2><form onSubmit={submit}>
    <input value={f.subject} onChange={e=>setF({...f,subject:e.target.value})} placeholder="Subject" required />
    <select value={f.priority} onChange={e=>setF({...f,priority:e.target.value})}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select>
    <textarea value={f.message} onChange={e=>setF({...f,message:e.target.value})} placeholder="Describe your issue" required />
    <button>Submit Ticket</button></form></div>
    <div className="card"><h3>My Tickets</h3>{items.map(t=><div key={t._id} className="bid"><strong>{t.subject}</strong> <span className="badge">{t.status}</span><div className="muted">Priority: {t.priority}</div><p>{t.message}</p>{t.adminReply && <div className="card"><strong>Admin reply:</strong> {t.adminReply}</div>}</div>)}</div></div>;
}
