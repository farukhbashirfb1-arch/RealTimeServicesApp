import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { useToast } from '../components/Toast';
export default function Favorites() {
  const [items,setItems]=useState([]); const toast=useToast();
  const load=()=>api.get('/favorites').then(r=>setItems(r.data));
  useEffect(load,[]);
  const remove=async id=>{await api.delete(`/favorites/${id}`); toast.push('Removed from favorites'); load();};
  return <div className="card"><h2>Saved Providers</h2>{!items.length && <div className="muted">No saved providers.</div>}
    {items.map(f=><div key={f._id} className="bid"><strong>{f.provider?.name}</strong><div className="muted">Rating: {f.provider?.ratingAvg||0} • {(f.provider?.skills||[]).join(', ')}</div>
      <div className="row" style={{marginTop:8}}><Link to={`/providers/${f.provider?._id}`}><button className="secondary">View</button></Link><button className="danger" onClick={()=>remove(f.provider?._id)}>Remove</button></div></div>)}
  </div>;
}
