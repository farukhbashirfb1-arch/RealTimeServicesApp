import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
export default function Profile() {
  const { user, setUser } = useAuth();
  const [f,setF]=useState({name:'',phone:'',bio:'',address:'',skills:''});
  const [msg,setMsg]=useState(''); const [err,setErr]=useState('');
  useEffect(()=>{ if(user) setF({name:user.name||'',phone:user.phone||'',bio:user.bio||'',address:user.address||'',skills:(user.skills||[]).join(', ')}); },[user]);
  const set=k=>e=>setF({...f,[k]:e.target.value});
  const submit=async e=>{e.preventDefault(); setErr(''); setMsg(''); try{const r=await api.put('/auth/profile',{...f,skills:f.skills.split(',').map(s=>s.trim()).filter(Boolean)}); setUser(r.data.user); setMsg('Profile updated');}catch(e){setErr(e.response?.data?.message||e.message)}};
  return <div className="card"><h2>My Profile</h2><div className="muted">Role: {user?.role} • Email: {user?.email} • Rating: {user?.ratingAvg?.toFixed?.(1) ?? user?.ratingAvg ?? 0}</div>
    <form onSubmit={submit}><input value={f.name} onChange={set('name')} placeholder="Name" />
      <input value={f.phone} onChange={set('phone')} placeholder="Phone" />
      <input value={f.address} onChange={set('address')} placeholder="Address" />
      <input value={f.skills} onChange={set('skills')} placeholder="Skills (comma separated)" />
      <textarea value={f.bio} onChange={set('bio')} placeholder="Bio" />
      {msg && <div className="badge">{msg}</div>} {err && <div className="error">{err}</div>}
      <div><button type="submit">Save Profile</button></div></form></div>;
}
