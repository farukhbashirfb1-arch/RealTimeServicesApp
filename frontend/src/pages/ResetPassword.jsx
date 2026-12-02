import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useToast } from '../components/Toast';
export default function ResetPassword() {
  const [token,setToken]=useState(''); const [password,setPassword]=useState(''); const nav=useNavigate(); const toast=useToast();
  const submit=async e=>{e.preventDefault(); try{await api.post('/auth/reset-password',{token,password}); toast.push('Password reset successful'); nav('/login');}catch(e){toast.push(e.response?.data?.message||e.message,'error')}};
  return <div className="card"><h2>Reset Password</h2><form onSubmit={submit}>
    <input value={token} onChange={e=>setToken(e.target.value)} placeholder="Reset token" required />
    <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="New password" required />
    <button type="submit">Reset Password</button></form></div>;
}
