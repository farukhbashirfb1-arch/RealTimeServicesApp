import User from '../models/User.js';
export async function listProviders(req, res) {
  const providers = await User.find({ role: 'provider' }).select('-password').sort({ ratingAvg: -1, createdAt: -1 });
  res.json(providers);
}
