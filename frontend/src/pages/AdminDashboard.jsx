import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
export default function AdminDashboard() {
  const [s,setS]=useState(null);
  useEffect(()=>{api.get('/admin/stats').then(r=>setS(r.data));},[]);
  if(!s) return <div className="card">Loading...</div>;
  const cards=[['Users',s.users,'/admin/users'],['Seekers',s.seekers,'/admin/users'],['Providers',s.providers,'/admin/users'],['Requests',s.requests,'/admin/requests'],['Open Requests',s.openRequests,'/admin/requests'],['Bids',s.bids,'/admin/bids'],['Reviews',s.reviews,'/admin/reviews']];
  return <div><div className="card"><h2>Admin Dashboard</h2><p className="muted">Platform overview and management.</p></div>
    <div className="grid">{cards.map(([k,v,to])=><Link key={k} to={to} className="card quick"><div className="muted">{k}</div><h2>{v}</h2></Link>)}</div></div>;
}
