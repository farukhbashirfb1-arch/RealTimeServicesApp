import { useEffect, useState } from 'react';
import api from '../api/client';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../components/Toast';
export default function AdminUsers() {
  const [users,setUsers]=useState([]); const [del,setDel]=useState(null); const toast=useToast();
  const load=()=>api.get('/auth/users').then(r=>setUsers(r.data));
  useEffect(load,[]);
  const confirm=async()=>{try{await api.delete(`/auth/users/${del._id}`); toast.push('User deleted'); setDel(null); load();}catch(e){toast.push(e.response?.data?.message||e.message,'error')}};
  return <div className="card"><h2>User Management</h2>
    <table className="simple"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr></thead><tbody>
      {users.map(u=><tr key={u._id}><td>{u.name}</td><td>{u.email}</td><td><span className="badge">{u.role}</span></td><td>{u.role!=='admin' && <button className="danger" onClick={()=>setDel(u)}>Delete</button>}</td></tr>)}
    </tbody></table>
    <ConfirmModal open={!!del} title="Delete User" message={`Delete ${del?.name}?`} onConfirm={confirm} onClose={()=>setDel(null)} />
  </div>;
}
