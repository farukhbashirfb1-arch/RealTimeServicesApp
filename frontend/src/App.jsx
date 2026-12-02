import { Routes, Route, Navigate } from 'react-router-dom';
import Nav from './components/Nav';
import Sidebar from './components/Sidebar';
import { ToastProvider } from './components/Toast';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateRequest from './pages/CreateRequest';
import RequestDetail from './pages/RequestDetail';
import Notifications from './pages/Notifications';
import MyBids from './pages/MyBids';
import Landing from './pages/Landing';
import Profile from './pages/Profile';
import MyRequests from './pages/MyRequests';
import BrowseRequests from './pages/BrowseRequests';
import ServiceCategories from './pages/ServiceCategories';
import Providers from './pages/Providers';
import About from './pages/About';
import Settings from './pages/Settings';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminRequests from './pages/AdminRequests';
import AdminBids from './pages/AdminBids';
import AdminReviews from './pages/AdminReviews';
import Reviews from './pages/Reviews';
import ProviderProfile from './pages/ProviderProfile';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Favorites from './pages/Favorites';
import Support from './pages/Support';
import AdminCategories from './pages/AdminCategories';
import AdminTickets from './pages/AdminTickets';
import Analytics from './pages/Analytics';
import MapExplorer from './pages/MapExplorer';
import { useAuth } from './context/AuthContext';

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="container">Loading...</div>;
  return user ? children : <Navigate to="/login" />;
}

function RoleRoute({ role, children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="container">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/dashboard" />;
  return children;
}

function AppShell() {
  const { user } = useAuth();
  return <div className={user ? 'app-shell' : ''}>
    {user && <Sidebar />}
    <div className={user ? 'main-area' : ''}>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/create-request" element={<RoleRoute role="seeker"><CreateRequest /></RoleRoute>} />
          <Route path="/my-requests" element={<RoleRoute role="seeker"><MyRequests /></RoleRoute>} />
          <Route path="/browse-requests" element={<RoleRoute role="provider"><BrowseRequests /></RoleRoute>} />
          <Route path="/requests/:id" element={<Protected><RequestDetail /></Protected>} />
          <Route path="/notifications" element={<Protected><Notifications /></Protected>} />
          <Route path="/my-bids" element={<RoleRoute role="provider"><MyBids /></RoleRoute>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="/categories" element={<Protected><ServiceCategories /></Protected>} />
          <Route path="/providers" element={<Protected><Providers /></Protected>} />
          <Route path="/providers/:id" element={<Protected><ProviderProfile /></Protected>} />
          <Route path="/reviews" element={<Protected><Reviews /></Protected>} />
          <Route path="/settings" element={<Protected><Settings /></Protected>} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/favorites" element={<RoleRoute role="seeker"><Favorites /></RoleRoute>} />
          <Route path="/support" element={<Protected><Support /></Protected>} />
          <Route path="/analytics" element={<Protected><Analytics /></Protected>} />
          <Route path="/map" element={<Protected><MapExplorer /></Protected>} />
          <Route path="/admin/categories" element={<RoleRoute role="admin"><AdminCategories /></RoleRoute>} />
          <Route path="/admin/tickets" element={<RoleRoute role="admin"><AdminTickets /></RoleRoute>} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<RoleRoute role="admin"><AdminDashboard /></RoleRoute>} />
          <Route path="/admin/users" element={<RoleRoute role="admin"><AdminUsers /></RoleRoute>} />
          <Route path="/admin/requests" element={<RoleRoute role="admin"><AdminRequests /></RoleRoute>} />
          <Route path="/admin/bids" element={<RoleRoute role="admin"><AdminBids /></RoleRoute>} />
          <Route path="/admin/reviews" element={<RoleRoute role="admin"><AdminReviews /></RoleRoute>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  </div>;
}

export default function App() { return <ToastProvider><AppShell /></ToastProvider>; }
