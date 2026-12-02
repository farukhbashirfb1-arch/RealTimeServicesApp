import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import Modal from '../components/Modal';
export default function Providers() {
  const [items,setItems]=useState([]); const [err,setErr]=useState(''); const [sel,setSel]=useState(null);
  useEffect(()=>{api.get('/providers').then(r=>setItems(r.data)).catch(e=>setErr(e.response?.data?.message||e.message));},[]);
  return <div><div className="card"><h2>Service Providers</h2><p className="muted">Registered providers with ratings and skills.</p></div>
    {err && <div className="error">{err}</div>}
    <div className="grid">{items.map(p=><div key={p._id||p.id} className="card"><h3>{p.name}</h3><div className="muted">Rating: {p.ratingAvg?.toFixed?.(1) ?? p.ratingAvg ?? 0} ({p.ratingCount||0})</div><p>{p.bio||'No bio provided.'}</p><div className="muted">Skills: {(p.skills||[]).join(', ')||'N/A'}</div>
      <div className="row" style={{marginTop:10}}><button onClick={()=>setSel(p)}>Quick View</button><Link to={`/providers/${p._id||p.id}`}><button className="secondary">Full Profile</button></Link></div></div>)}</div>
    <Modal open={!!sel} title={sel?.name||'Provider'} onClose={()=>setSel(null)}>{sel && <div><p><strong>Email:</strong> {sel.email}</p><p><strong>Phone:</strong> {sel.phone||'N/A'}</p><p><strong>Address:</strong> {sel.address||'N/A'}</p><p><strong>Skills:</strong> {(sel.skills||[]).join(', ')||'N/A'}</p><p><strong>Rating:</strong> {sel.ratingAvg||0}</p><p>{sel.bio}</p></div>}</Modal>
  </div>;
}
