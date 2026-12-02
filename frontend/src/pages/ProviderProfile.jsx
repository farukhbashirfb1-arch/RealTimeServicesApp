import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
export default function ProviderProfile() {
  const { id } = useParams(); const { user } = useAuth(); const toast = useToast();
  const [p, setP] = useState(null); const [loading, setLoading] = useState(true); const [err, setErr] = useState('');
  useEffect(() => {
    setLoading(true);
    api.get('/providers')
      .then(r => setP((r.data || []).find(x => String(x._id) === String(id)) || null))
      .catch(e => setErr(e.response?.data?.message || e.message))
      .finally(() => setLoading(false));
  }, [id]);
  const save = async () => { try { await api.post('/favorites', { providerId: id }); toast.push('Provider saved'); } catch (e) { toast.push(e.response?.data?.message || 'Could not save', 'error'); } };
  if (loading) return <div className="card">Loading...</div>;
  if (err) return <div className="error">{err}</div>;
  if (!p) return <div className="card">Provider not found.</div>;
  return <div className="card"><h2>{p.name}</h2><div className="muted">Provider Profile</div>
    {user.role==='seeker' && <div style={{margin:'10px 0'}}><button onClick={save}>Save Provider</button></div>}
    <table className="simple"><tbody>
      <tr><th>Email</th><td>{p.email}</td></tr><tr><th>Phone</th><td>{p.phone||'-'}</td></tr>
      <tr><th>Address</th><td>{p.address||'-'}</td></tr><tr><th>Rating</th><td>{p.ratingAvg?.toFixed?.(1)||0} ({p.ratingCount||0} reviews)</td></tr>
      <tr><th>Skills</th><td>{(p.skills||[]).join(', ')||'-'}</td></tr><tr><th>Bio</th><td>{p.bio||'-'}</td></tr>
    </tbody></table></div>;
}
