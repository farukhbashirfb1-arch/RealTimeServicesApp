import User from '../models/User.js';
import ServiceRequest from '../models/ServiceRequest.js';
import Bid from '../models/Bid.js';
import Review from '../models/Review.js';

export async function stats(req, res) {
  const [users, seekers, providers, requests, openRequests, bids, reviews] = await Promise.all([
    User.countDocuments(), User.countDocuments({role:'seeker'}), User.countDocuments({role:'provider'}),
    ServiceRequest.countDocuments(), ServiceRequest.countDocuments({status:'open'}), Bid.countDocuments(), Review.countDocuments()
  ]);
  res.json({ users, seekers, providers, requests, openRequests, bids, reviews });
}

export async function allRequests(req, res) {
  const items = await ServiceRequest.find().populate('seeker','name email').populate('selectedProvider','name email').sort({createdAt:-1});
  res.json(items);
}

export async function allBids(req, res) {
  const items = await Bid.find().populate('provider','name email').populate('request','title status').sort({createdAt:-1});
  res.json(items);
}

export async function allReviews(req, res) {
  const items = await Review.find().populate('seeker','name').populate('provider','name').populate('request','title').sort({createdAt:-1});
  res.json(items);
}
