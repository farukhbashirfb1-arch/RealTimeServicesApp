import Review from '../models/Review.js';
import ServiceRequest from '../models/ServiceRequest.js';
import User from '../models/User.js';

export async function createReview(req, res) {
  try {
    const { requestId, rating, comment } = req.body;
    const numericRating = Number(rating);
    if (!requestId || !Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ message: 'Valid requestId and rating (1-5) are required' });
    }
    const request = await ServiceRequest.findById(requestId);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (String(request.seeker) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    if (request.status !== 'completed' || !request.selectedProvider) return res.status(400).json({ message: 'Request not completed' });
    const existing = await Review.findOne({ request: request._id, seeker: req.user._id });
    if (existing) return res.status(400).json({ message: 'You have already reviewed this request' });
    const review = await Review.create({ request: request._id, seeker: req.user._id, provider: request.selectedProvider, rating: numericRating, comment });
    const agg = await Review.aggregate([{ $match: { provider: request.selectedProvider } }, { $group: { _id: '$provider', avg: { $avg: '$rating' }, count: { $sum: 1 } } }]);
    if (agg[0]) await User.findByIdAndUpdate(request.selectedProvider, { ratingAvg: agg[0].avg, ratingCount: agg[0].count });
    res.status(201).json(review);
  } catch (e) {
    if (e.code === 11000) return res.status(400).json({ message: 'You have already reviewed this request' });
    res.status(500).json({ message: e.message });
  }
}
