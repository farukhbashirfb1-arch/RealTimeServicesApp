import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';

export default function MapExplorer() {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const ok = key && !key.includes('your_');
  const [providers, setProviders] = useState([]);
  const [requests, setRequests] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    Promise.all([api.get('/providers'), api.get('/requests?status=open')])
      .then(([p, r]) => {
        setProviders(p.data || []);
        setRequests(r.data || []);
        const firstWithCoords = (p.data || []).find(x => x.location?.lat != null && x.location?.lng != null)
          || (r.data || []).find(x => x.location?.lat != null && x.location?.lng != null);
        if (firstWithCoords) setSelected({ label: firstWithCoords.name || firstWithCoords.title, ...firstWithCoords.location });
      })
      .catch(() => {});
  }, []);

  const mapSrc = ok
    ? (selected
      ? `https://www.google.com/maps/embed/v1/place?key=${key}&q=${selected.lat},${selected.lng}`
      : `https://www.google.com/maps/embed/v1/search?key=${key}&q=service+providers`)
    : null;

  return <div>
    <div className="card">
      <h2>Map Explorer</h2>
      <p className="muted">Location-based service discovery across registered providers and open requests.</p>
      {selected && <div className="muted" style={{ marginBottom: 8 }}>Focused on: <strong>{selected.label}</strong> ({selected.lat}, {selected.lng})</div>}
      {mapSrc
        ? <iframe title="map" width="100%" height="380" style={{ border: 0 }} loading="lazy" src={mapSrc} />
        : <div className="muted">Set a real <code>VITE_GOOGLE_MAPS_API_KEY</code> in frontend <code>.env</code> to enable interactive Google Maps embed.</div>}
    </div>
    <div className="grid">
      <div className="card">
        <h3>Providers ({providers.length})</h3>
        {!providers.length && <div className="muted">No providers found.</div>}
        {providers.map(p => (
          <div key={p._id} className="bid">
            <strong>{p.name}</strong>
            <div className="muted">{p.address || 'No address'} • Rating: {p.ratingAvg?.toFixed?.(1) ?? 0}</div>
            <div className="row" style={{ marginTop: 6 }}>
              {p.location?.lat != null && <button className="secondary" onClick={() => setSelected({ label: p.name, ...p.location })}>Focus Map</button>}
              <Link to={`/providers/${p._id}`}><button>Profile</button></Link>
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>Open Requests ({requests.length})</h3>
        {!requests.length && <div className="muted">No open requests.</div>}
        {requests.map(r => (
          <div key={r._id} className="bid">
            <strong>{r.title}</strong>
            <div className="muted">{r.category} • {r.address || 'No address'}</div>
            <div className="row" style={{ marginTop: 6 }}>
              {r.location?.lat != null && <button className="secondary" onClick={() => setSelected({ label: r.title, ...r.location })}>Focus Map</button>}
              <Link to={`/requests/${r._id}`}><button>Open</button></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>;
}
