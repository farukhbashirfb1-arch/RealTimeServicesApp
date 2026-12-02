import { useEffect, useState } from 'react';
import api from '../api/client';
import { useToast } from '../components/Toast';
export default function AdminCategories() {
  const [items,setItems]=useState([]); const [f,setF]=useState({name:'',description:''}); const toast=useToast();
  const load=()=>api.get('/categories').then(r=>setItems(r.data));
  useEffect(load,[]);
  const submit=async e=>{e.preventDefault(); await api.post('/categories',f); setF({name:'',description:''}); toast.push('Category added'); load();};
  const del=async id=>{await api.delete(`/categories/${id}`); toast.push('Category deleted'); load();};
  return <div><div className="card"><h2>Manage Categories</h2><form onSubmit={submit}><div className="row"><input value={f.name} onChange={e=>setF({...f,name:e.target.value})} placeholder="Category name" required /><input value={f.description} onChange={e=>setF({...f,description:e.target.value})} placeholder="Description" /></div><button>Add Category</button></form></div>
    <div className="card"><table className="simple"><thead><tr><th>Name</th><th>Description</th><th></th></tr></thead><tbody>{items.map(c=><tr key={c._id}><td>{c.name}</td><td>{c.description}</td><td><button className="danger" onClick={()=>del(c._id)}>Delete</button></td></tr>)}</tbody></table></div></div>;
}
