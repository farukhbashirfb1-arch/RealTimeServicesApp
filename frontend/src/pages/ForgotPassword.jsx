import { useState } from 'react';
import api from '../api/client';
import { useToast } from '../components/Toast';
export default function ForgotPassword() {
  const [email,setEmail]=useState(''); const [token,setToken]=useState(''); const toast=useToast();
  const submit=async e=>{e.preventDefault(); const r=await api.post('/auth/forgot-password',{email}); setToken(r.data.token||''); toast.push(r.data.message);};
  return <div className="card"><h2>Forgot Password</h2><p className="muted">Enter your email to generate a reset token (demo returns token on screen).</p>
    <form onSubmit={submit}><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required /><button>Generate Reset Token</button></form>
    {token && <div className="card" style={{marginTop:12}}><strong>Demo token:</strong><div style={{wordBreak:'break-all'}}>{token}</div><div className="muted">Use it on Reset Password screen.</div></div>}</div>;
}
