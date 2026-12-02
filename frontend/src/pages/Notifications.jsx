import { useEffect, useState } from 'react';
import api from '../api/client';
export default function Notifications() {
  const [items,setItems]=useState([]);
  const load=()=>api.get('/notifications').then(r=>setItems(r.data));
  useEffect(load,[]);
  const read=async()=>{await api.post('/notifications/read'); load();};
  return <div className="card"><div className="row" style={{justifyContent:'space-between'}}><h2>Notifications</h2><button onClick={read}>Mark all read</button></div>
    {!items.length && <div className="muted">No notifications.</div>}
    {items.map(n=><div key={n._id} className="bid"><strong>{n.title}</strong> <span className="muted">{n.isRead?'':'(new)'}</span><div>{n.message}</div><div className="muted">{new Date(n.createdAt).toLocaleString()}</div></div>)}
  </div>;
}
