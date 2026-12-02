import ServiceRequest from '../models/ServiceRequest.js';
import Bid from '../models/Bid.js';
import Notification from '../models/Notification.js';
import { rankBids } from '../utils/ranking.js';

const VALID_TRANSITIONS = {
  open: ['cancelled'],
  assigned: ['in_progress', 'completed', 'cancelled'],
  in_progress: ['completed', 'cancelled'],
  completed: [],
  cancelled: []
};

export async function createRequest(req, res) {
  try {
    const { category, title, description, address, location, budgetMin, budgetMax } = req.body;
    if (!category || !title || !description) return res.status(400).json({ message: 'Missing required fields' });
    if (budgetMin !== undefined && budgetMax !== undefined && Number(budgetMin) > Number(budgetMax)) {
      return res.status(400).json({ message: 'Minimum budget cannot exceed maximum budget' });
    }
    const request = await ServiceRequest.create({
      seeker: req.user._id, category, title, description, address, location, budgetMin, budgetMax
    });
    res.status(201).json(request);
  } catch (e) { res.status(500).json({ message: e.message }); }
}

export async function listRequests(req, res) {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.category) filter.category = req.query.category;
    if (req.user.role === 'seeker') {
      filter.seeker = req.user._id;
    } else if (req.user.role === 'provider') {
      if (req.query.mine === 'true') {
        filter.selectedProvider = req.user._id;
      } else if (!req.query.status) {
        // Providers by default see open marketplace requests + jobs assigned to them
        filter.$or = [{ status: 'open' }, { selectedProvider: req.user._id }];
      }
    }
    const requests = await ServiceRequest.find(filter)
      .populate('seeker', 'name email')
      .populate('selectedProvider', 'name ratingAvg')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (e) { res.status(500).json({ message: e.message }); }
}

export async function getRequest(req, res) {
  try {
    const request = await ServiceRequest.findById(req.params.id)
      .populate('seeker', 'name email')
      .populate('selectedProvider', 'name ratingAvg');
    if (!request) return res.status(404).json({ message: 'Request not found' });

    const isOwner = String(request.seeker?._id || request.seeker) === String(req.user._id);
    const isAssignedProvider = String(request.selectedProvider?._id || request.selectedProvider) === String(req.user._id);
    const isAdmin = req.user.role === 'admin';

    if (req.user.role === 'seeker' && !isOwner) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const bidQuery = { request: request._id };
    if (req.user.role === 'provider') {
      if (request.status !== 'open' && !isAssignedProvider) {
        const ownBid = await Bid.exists({ request: request._id, provider: req.user._id });
        if (!ownBid) return res.status(403).json({ message: 'Forbidden' });
      }
      bidQuery.provider = req.user._id;
    }

    const bids = await Bid.find(bidQuery).populate('provider', 'name ratingAvg ratingCount location skills');
    const ranked = rankBids(bids.map(b => b.toObject({ virtuals: false })), request.location).map(b => ({
      ...b, provider: b.provider
    }));
    res.json({ request, bids: ranked });
  } catch (e) { res.status(500).json({ message: e.message }); }
}

export async function selectBid(req, res) {
  try {
    const request = await ServiceRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (String(request.seeker) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    if (request.status !== 'open') return res.status(400).json({ message: 'Request is not open for selection' });
    const bid = await Bid.findById(req.body.bidId).populate('provider');
    if (!bid || String(bid.request) !== String(request._id)) return res.status(400).json({ message: 'Invalid bid' });
    await Bid.updateMany({ request: request._id }, { status: 'rejected' });
    bid.status = 'accepted';
    await bid.save();
    request.status = 'assigned';
    request.selectedBid = bid._id;
    request.selectedProvider = bid.provider._id;
    await request.save();
    await Notification.create({ user: bid.provider._id, type: 'bid_selected', title: 'Bid Selected', message: `Your bid was selected for "${request.title}"`, relatedRequest: request._id });
    res.json({ message: 'Provider selected', request });
  } catch (e) { res.status(500).json({ message: e.message }); }
}

export async function updateStatus(req, res) {
  try {
    const request = await ServiceRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    const nextStatus = req.body.status;
    const allowed = ['open', 'assigned', 'in_progress', 'completed', 'cancelled'];
    if (!allowed.includes(nextStatus)) return res.status(400).json({ message: 'Invalid status' });
    const isOwner = String(request.seeker) === String(req.user._id);
    const isProvider = request.selectedProvider && String(request.selectedProvider) === String(req.user._id);
    if (!isOwner && !isProvider) return res.status(403).json({ message: 'Forbidden' });
    if (nextStatus === 'cancelled' && !isOwner) return res.status(403).json({ message: 'Only the seeker can cancel a request' });
    if (!(VALID_TRANSITIONS[request.status] || []).includes(nextStatus)) {
      return res.status(400).json({ message: `Cannot change status from ${request.status} to ${nextStatus}` });
    }
    request.status = nextStatus;
    await request.save();
    res.json(request);
  } catch (e) { res.status(500).json({ message: e.message }); }
}
