import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Nav() {
  const { user, logout } = useAuth();
  return <div className="nav"><div className="brand"><Link to={user ? (user.role==='admin'?'/admin':'/dashboard') : '/'}>Real Time Services App</Link></div><div className="links">
    {!user && <><Link to="/about">About</Link><Link to="/login">Login</Link><Link to="/register">Register</Link></>}
    {user && <><span className="muted">{user.name} ({user.role})</span><Link to="/notifications">Notifications</Link><button onClick={logout}>Logout</button></>}
  </div></div>;
}
