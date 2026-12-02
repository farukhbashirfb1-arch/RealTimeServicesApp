import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

const isConfigured = (val) => Boolean(val && !val.includes('your_') && !val.includes('placeholder'));

export default function Settings() {
  const { user } = useAuth(); const toast = useToast();
  const [notif, setNotif] = useState(() => localStorage.getItem('rtsa_pref_notif') !== 'false');
  const [emailNotif, setEmailNotif] = useState(() => localStorage.getItem('rtsa_pref_email') !== 'false');
  const env = {
    api: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    clerk: isConfigured(import.meta.env.VITE_CLERK_PUBLISHABLE_KEY) ? 'Env configured (SDK not wired)' : 'Not configured',
    maps: isConfigured(import.meta.env.VITE_GOOGLE_MAPS_API_KEY) ? 'Configured' : 'Not configured',
    firebase: isConfigured(import.meta.env.VITE_FIREBASE_PROJECT_ID) ? 'Env configured (SDK not wired)' : 'Not configured',
  };
  const savePrefs = () => {
    localStorage.setItem('rtsa_pref_notif', String(notif));
    localStorage.setItem('rtsa_pref_email', String(emailNotif));
    toast.push('Preferences saved');
  };
  return <div><div className="card"><h2>Settings</h2><p className="muted">Manage account preferences and integration status.</p></div>
    <div className="card"><h3>Account</h3><table className="simple"><tbody>
      <tr><th>Name</th><td>{user.name}</td></tr><tr><th>Email</th><td>{user.email}</td></tr><tr><th>Role</th><td>{user.role}</td></tr>
    </tbody></table></div>
    <div className="card"><h3>Preferences</h3>
      <label><input type="checkbox" checked={notif} onChange={e => setNotif(e.target.checked)} /> In-app notifications</label><br />
      <label><input type="checkbox" checked={emailNotif} onChange={e => setEmailNotif(e.target.checked)} /> Email notifications (future)</label><br />
      <button style={{ marginTop: 10 }} onClick={savePrefs}>Save Preferences</button>
    </div>
    <div className="card"><h3>Integration Status</h3><table className="simple"><tbody>
      <tr><th>API URL</th><td>{env.api}</td></tr>
      <tr><th>Clerk</th><td>{env.clerk}</td></tr>
      <tr><th>Google Maps</th><td>{env.maps}</td></tr>
      <tr><th>Firebase</th><td>{env.firebase}</td></tr>
    </tbody></table>
    <p className="muted">Update <code>frontend/.env</code> and <code>backend/.env</code> with real credentials.</p></div></div>;
}
