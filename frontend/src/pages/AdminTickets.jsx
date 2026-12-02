import { useEffect, useState } from 'react';
import api from '../api/client';
import Modal from '../components/Modal';
import { useToast } from '../components/Toast';
export default function AdminTickets() {
  const [items,setItems]=useState([]); const [sel,setSel]=useState(null); const [reply,setReply]=useState(''); const [status,setStatus]=useState('in_progress'); const toast=useToast();
  const load=()=>api.get('/tickets').then(r=>setItems(r.data));
  useEffect(load,[]);
  const save=async()=>{await api.patch(`/tickets/${sel._id}`,{adminReply:reply,status}); setSel(null); toast.push('Ticket updated'); load();};
  return <div className="card"><h2>Support Tickets</h2>
    <table className="simple"><thead><tr><th>User</th><th>Subject</th><th>Priority</th><th>Status</th><th></th></tr></thead><tbody>
      {items.map(t=><tr key={t._id}><td>{t.user?.name}</td><td>{t.subject}</td><td>{t.priority}</td><td><span className="badge">{t.status}</span></td><td><button className="secondary" onClick={()=>{setSel(t); setReply(t.adminReply||''); setStatus(t.status);}}>Open</button></td></tr>)}
    </tbody></table>
    <Modal open={!!sel} title="Ticket Details" onClose={()=>setSel(null)}>{sel && <div><p><strong>{sel.subject}</strong></p><p>{sel.message}</p><select value={status} onChange={e=>setStatus(e.target.value)}><option>open</option><option>in_progress</option><option>resolved</option><option>closed</option></select><textarea value={reply} onChange={e=>setReply(e.target.value)} placeholder="Admin reply" /><button onClick={save}>Save</button></div>}</Modal>
  </div>;
}
