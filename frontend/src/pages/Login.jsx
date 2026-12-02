import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('seeker@demo.com');
  const [password, setPassword] = useState('Password123!');
  const [err, setErr] = useState('');
  const nav = useNavigate();
  const { login } = useAuth();
  const submit = async e => {
    e.preventDefault(); setErr('');
    try {
      const r = await api.post('/auth/login', { email, password });
      login(r.data.token, r.data.user);
      nav(r.data.user?.role === 'admin' ? '/admin' : '/dashboard');
    } catch (e) { setErr(e.response?.data?.message || e.message); }
  };
  return <div className="card"><h2>Login</h2><p className="muted">JWT authentication backed by MongoDB.</p>
    <form onSubmit={submit}><input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
      {err && <div className="error">{err}</div>}<button type="submit">Login</button></form>
      <div style={{ marginTop: 10 }}><Link to="/forgot-password">Forgot password?</Link> • <Link to="/reset-password">Reset password</Link></div></div>;
}
