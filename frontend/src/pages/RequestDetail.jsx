import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/Modal';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../components/Toast';

export default function RequestDetail() {
  const { id } = useParams(); const { user } = useAuth(); const toast=useToast();
  const [data,setData]=useState(null); const [err,setErr]=useState('');
  const [bid,setBid]=useState({amount:'',proposal:'',estimatedDuration:''});
  const [showBid,setShowBid]=useState(false); const [selecting,setSelecting]=useState(null); const [statusConfirm,setStatusConfirm]=useState(null);
  const [reviewOpen,setReviewOpen]=useState(false); const [review,setReview]=useState({rating:5,comment:''});
  const load = () => {
    setErr('');
    api.get(`/requests/${id}`).then(r => setData(r.data)).catch(e => setErr(e.response?.data?.message || e.message));
  };
  useEffect(load, [id]);
  const submitBid = async e => { e.preventDefault(); setErr(''); try { await api.post(`/bids/${id}`, { ...bid, amount: Number(bid.amount) }); setBid({ amount: '', proposal: '', estimatedDuration: '' }); setShowBid(false); toast.push('Bid submitted'); load(); } catch (e) { setErr(e.response?.data?.message || e.message); } };
  const selectBid = async () => { try { await api.post(`/requests/${id}/select`, { bidId: selecting }); setSelecting(null); toast.push('Provider selected'); load(); } catch (e) { setErr(e.response?.data?.message || e.message); } };
  const setStatus = async () => { try { await api.patch(`/requests/${id}/status`, { status: statusConfirm }); setStatusConfirm(null); toast.push('Status updated'); load(); } catch (e) { setErr(e.response?.data?.message || e.message); } };
  const submitReview = async e => { e.preventDefault(); try { await api.post('/reviews', { requestId: id, rating: Number(review.rating), comment: review.comment }); setReviewOpen(false); toast.push('Review submitted'); } catch (e) { toast.push(e.response?.data?.message || e.message, 'error'); } };
  if (!data && err) return <div className="error">{err}</div>;
  if (!data) return <div className="card">Loading...</div>;
  const { request, bids } = data;
  const mapsKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const mapUrl = mapsKey && request.location?.lat != null && request.location?.lng != null && !mapsKey.includes('your_') ? `https://www.google.com/maps/embed/v1/place?key=${mapsKey}&q=${request.location.lat},${request.location.lng}` : null;
  const userId = String(user.id || user._id);
  const isOwner = String(request.seeker?._id || request.seeker) === userId;
  const isAssignedProvider = request.selectedProvider && String(request.selectedProvider?._id || request.selectedProvider) === userId;
  return <div>
    <div className="card"><h2>{request.title}</h2><div className="muted">{request.category} • <span className="badge">{request.status}</span></div>
      <p>{request.description}</p><div className="muted">{request.address}</div>
      <div className="row" style={{ marginTop: 12 }}>
        {(isOwner || isAssignedProvider) && request.status === 'assigned' && <button onClick={() => setStatusConfirm('in_progress')}>Start Work</button>}
        {(isOwner || isAssignedProvider) && (request.status === 'assigned' || request.status === 'in_progress') && <button onClick={() => setStatusConfirm('completed')}>Mark Completed</button>}
        {isOwner && !['completed', 'cancelled'].includes(request.status) && <button className="secondary" onClick={() => setStatusConfirm('cancelled')}>Cancel</button>}
        {isOwner && request.status === 'completed' && <button onClick={() => setReviewOpen(true)}>Leave Review</button>}
        {user.role === 'provider' && request.status === 'open' && <button onClick={() => setShowBid(true)}>Submit Bid</button>}
      </div>
      {mapUrl ? <iframe title="map" width="100%" height="260" style={{ border: 0, marginTop: 12 }} loading="lazy" src={mapUrl}></iframe>
        : <div className="muted" style={{ marginTop: 12 }}>Google Maps preview appears when a real `VITE_GOOGLE_MAPS_API_KEY` is set in frontend `.env`.</div>}
    </div>
    {err && <div className="error">{err}</div>}
    <div className="card"><h3>Bids (Ranked by price/rating/proximity)</h3>
      {!bids.length && <div className="muted">No bids yet.</div>}
      {bids.map(b => <div key={b._id} className="bid"><div className="row" style={{ justifyContent: 'space-between' }}><strong>{b.provider?.name}</strong><span className="badge">Score: {b.score}</span></div>
        <div className="muted">Amount: Rs {b.amount} • Rating: {b.provider?.ratingAvg ?? 0} • Distance: {b.distanceKm != null ? b.distanceKm.toFixed(2) + ' km' : 'N/A'} • Status: {b.status}</div>
        <p>{b.proposal}</p><div className="muted">Duration: {b.estimatedDuration || 'N/A'}</div>
        {isOwner && request.status === 'open' && <button onClick={() => setSelecting(b._id)}>Select Provider</button>}
      </div>)}
    </div>
    <Modal open={showBid} title="Submit Bid" onClose={()=>setShowBid(false)}><form onSubmit={submitBid}>
      <input value={bid.amount} onChange={e=>setBid({...bid,amount:e.target.value})} placeholder="Amount (PKR)" required />
      <input value={bid.estimatedDuration} onChange={e=>setBid({...bid,estimatedDuration:e.target.value})} placeholder="Estimated duration" />
      <textarea value={bid.proposal} onChange={e=>setBid({...bid,proposal:e.target.value})} placeholder="Proposal" required />
      <button type="submit">Submit Bid</button></form></Modal>
    <ConfirmModal open={!!selecting} title="Select Provider" message="Select this provider for the request?" onConfirm={selectBid} onClose={()=>setSelecting(null)} />
    <ConfirmModal open={!!statusConfirm} title="Update Status" message={`Change request status to ${statusConfirm}?`} onConfirm={setStatus} onClose={()=>setStatusConfirm(null)} />
    <Modal open={reviewOpen} title="Leave Review" onClose={()=>setReviewOpen(false)}><form onSubmit={submitReview}>
      <select value={review.rating} onChange={e=>setReview({...review,rating:e.target.value})}>{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} Star{n>1?'s':''}</option>)}</select>
      <textarea value={review.comment} onChange={e=>setReview({...review,comment:e.target.value})} placeholder="Comment" />
      <button type="submit">Submit Review</button></form></Modal>
  </div>;
}
