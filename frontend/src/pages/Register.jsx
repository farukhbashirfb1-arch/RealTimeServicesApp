import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [f, setF] = useState({ name:'', email:'', password:'', role:'seeker', phone:'', address:'', lat:31.5204, lng:74.3587 });
  const [err, setErr] = useState(''); const nav = useNavigate(); const { login } = useAuth();
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setErr('');
    try {
      const payload = { ...f, location: { lat: Number(f.lat), lng: Number(f.lng) } };
      const r = await api.post('/auth/register', payload); login(r.data.token, r.data.user); nav('/dashboard');
    } catch (e) { setErr(e.response?.data?.message || e.message); }
  };
  return <div className="card"><h2>Register</h2>
    <form onSubmit={submit}>
      <input value={f.name} onChange={set('name')} placeholder="Full name" required />
      <input value={f.email} onChange={set('email')} placeholder="Email" required />
      <input type="password" value={f.password} onChange={set('password')} placeholder="Password" required />
      <select value={f.role} onChange={set('role')}><option value="seeker">Service Seeker</option><option value="provider">Service Provider</option></select>
      <input value={f.phone} onChange={set('phone')} placeholder="Phone" />
      <input value={f.address} onChange={set('address')} placeholder="Address" />
      <div className="row"><input value={f.lat} onChange={set('lat')} placeholder="Latitude" /><input value={f.lng} onChange={set('lng')} placeholder="Longitude" /></div>
      {err && <div className="error">{err}</div>}<button type="submit">Create Account</button>
    </form></div>;
}
