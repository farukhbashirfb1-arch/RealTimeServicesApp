import { Link } from 'react-router-dom';
export default function Landing() {
  return <div>
    <div className="card hero"><h1>Real Time Services App</h1><p className="muted">A MERN-based on-demand service marketplace connecting Service Seekers and Service Providers through competitive bidding, location-aware ranking, and real-time notifications.</p>
      <div className="row" style={{maxWidth:420}}><Link to="/register"><button>Get Started</button></Link><Link to="/login"><button className="secondary">Login</button></Link></div></div>
    <div className="grid">
      <div className="card"><h3>Post Requests</h3><p>Service Seekers create detailed service requests with category, budget, and location.</p></div>
      <div className="card"><h3>Competitive Bidding</h3><p>Providers submit bids with price, proposal, and estimated duration.</p></div>
      <div className="card"><h3>Smart Ranking</h3><p>Compare bids by price, provider rating, and geographical proximity.</p></div>
      <div className="card"><h3>Integrated Stack</h3><p>React, Node/Express, MongoDB, Clerk-ready auth, Google Maps, and Firebase notification config.</p></div>
    </div>
  </div>;
}
