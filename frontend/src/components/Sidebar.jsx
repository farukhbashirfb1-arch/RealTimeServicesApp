import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const menus = {
  seeker: [['/dashboard','Dashboard'],['/create-request','Create Request'],['/my-requests','My Requests'],['/providers','Providers'],['/favorites','Saved Providers'],['/categories','Categories'],['/map','Map Explorer'],['/analytics','Analytics'],['/notifications','Notifications'],['/reviews','Reviews'],['/support','Support'],['/profile','Profile'],['/settings','Settings'],['/about','About']],
  provider: [['/dashboard','Dashboard'],['/browse-requests','Browse Requests'],['/my-bids','My Bids'],['/categories','Categories'],['/map','Map Explorer'],['/analytics','Analytics'],['/notifications','Notifications'],['/reviews','Reviews'],['/support','Support'],['/profile','Profile'],['/settings','Settings'],['/about','About']],
  admin: [['/admin','Admin Dashboard'],['/admin/users','Users'],['/admin/requests','All Requests'],['/admin/bids','All Bids'],['/admin/reviews','Reviews'],['/admin/categories','Categories'],['/admin/tickets','Support Tickets'],['/analytics','Analytics'],['/profile','Profile'],['/settings','Settings'],['/about','About']],
};

export default function Sidebar() {
  const { user } = useAuth(); const loc = useLocation();
  if (!user) return null;
  const items = menus[user.role] || menus.seeker;
  return <aside className="sidebar"><div className="sidebar-role">{user.role.toUpperCase()} PANEL</div>
    {items.map(([to,label]) => <Link key={to} to={to} className={`side-link ${loc.pathname===to?'active':''}`}>{label}</Link>)}
  </aside>;
}
