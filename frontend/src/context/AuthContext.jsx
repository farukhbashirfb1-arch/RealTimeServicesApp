import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/client';

const Ctx = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem('rtsa_token');
    if (!token) { setLoading(false); return; }
    api.get('/auth/me').then(r => setUser(r.data.user)).catch(() => localStorage.removeItem('rtsa_token')).finally(() => setLoading(false));
  }, []);
  const login = (token, user) => { localStorage.setItem('rtsa_token', token); setUser(user); };
  const logout = () => { localStorage.removeItem('rtsa_token'); setUser(null); };
  return <Ctx.Provider value={{ user, setUser, login, logout, loading }}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);
