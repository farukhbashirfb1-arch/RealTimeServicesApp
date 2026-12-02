import Bid from '../models/Bid.js';
import ServiceRequest from '../models/ServiceRequest.js';
import Notification from '../models/Notification.js';

export async function createBid(req, res) {
  try {
    const { amount, proposal, estimatedDuration } = req.body;
    const request = await ServiceRequest.findById(req.params.requestId).populate('seeker');
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.status !== 'open') return res.status(400).json({ message: 'Request not open for bidding' });
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0 || !proposal) {
      return res.status(400).json({ message: 'Valid positive amount and proposal are required' });
    }
    const bid = await Bid.create({ request: request._id, provider: req.user._id, amount: numericAmount, proposal, estimatedDuration });
    await Notification.create({ user: request.seeker._id, type: 'new_bid', title: 'New Bid Received', message: `${req.user.name} submitted a bid for "${request.title}"`, relatedRequest: request._id });
    res.status(201).json(bid);
  } catch (e) {
    if (e.code === 11000) return res.status(400).json({ message: 'You already bid on this request' });
    res.status(500).json({ message: e.message });
  }
}

export async function myBids(req, res) {
  try {
    const bids = await Bid.find({ provider: req.user._id }).populate({ path: 'request', populate: { path: 'seeker', select: 'name' } }).sort({ createdAt: -1 });
    res.json(bids);
  } catch (e) { res.status(500).json({ message: e.message }); }
}
