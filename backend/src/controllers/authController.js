import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import ServiceRequest from '../models/ServiceRequest.js';
import Bid from '../models/Bid.js';
import Review from '../models/Review.js';
import Favorite from '../models/Favorite.js';
import Notification from '../models/Notification.js';
import Ticket from '../models/Ticket.js';

const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const safeUser = (u) => ({
  id: u._id,
  _id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
  phone: u.phone,
  bio: u.bio,
  skills: u.skills,
  address: u.address,
  location: u.location,
  ratingAvg: u.ratingAvg,
  ratingCount: u.ratingCount
});

export async function register(req, res) {
  try {
    const { name, email, password, role, phone, address, location, skills, bio } = req.body;
    if (!name || !email || !password || !role) return res.status(400).json({ message: 'Missing required fields' });
    if (String(password).length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
    if (!['seeker', 'provider'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(400).json({ message: 'Email already registered' });
    const user = await User.create({ name, email, password, role, phone, address, location, skills, bio });
    res.status(201).json({ token: sign(user._id), user: safeUser(user) });
  } catch (e) { res.status(500).json({ message: e.message }); }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').toLowerCase() });
    if (!user || !(await user.comparePassword(password || ''))) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({ token: sign(user._id), user: safeUser(user) });
  } catch (e) { res.status(500).json({ message: e.message }); }
}

export async function me(req, res) {
  res.json({ user: safeUser(req.user) });
}

export async function updateProfile(req, res) {
  try {
    const allowed = ['name', 'phone', 'bio', 'skills', 'address', 'location'];
    for (const k of allowed) if (req.body[k] !== undefined) req.user[k] = req.body[k];
    await req.user.save();
    res.json({ user: safeUser(req.user) });
  } catch (e) { res.status(500).json({ message: e.message }); }
}

export async function listUsers(req, res) {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (e) { res.status(500).json({ message: e.message }); }
}

export async function deleteUser(req, res) {
  try {
    if (String(req.user._id) === String(req.params.id)) return res.status(400).json({ message: 'Cannot delete self' });
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const ownedRequests = await ServiceRequest.find({ seeker: user._id }).select('_id');
    const ownedRequestIds = ownedRequests.map(r => r._id);

    await Promise.all([
      Bid.deleteMany({ $or: [{ provider: user._id }, { request: { $in: ownedRequestIds } }] }),
      Review.deleteMany({ $or: [{ seeker: user._id }, { provider: user._id }, { request: { $in: ownedRequestIds } }] }),
      Favorite.deleteMany({ $or: [{ seeker: user._id }, { provider: user._id }] }),
      Notification.deleteMany({ $or: [{ user: user._id }, { relatedRequest: { $in: ownedRequestIds } }] }),
      Ticket.deleteMany({ user: user._id }),
      ServiceRequest.deleteMany({ seeker: user._id }),
      ServiceRequest.updateMany({ selectedProvider: user._id, status: { $in: ['assigned', 'in_progress'] } }, { $unset: { selectedProvider: 1, selectedBid: 1 }, status: 'open' }),
      User.findByIdAndDelete(user._id)
    ]);

    res.json({ ok: true });
  } catch (e) { res.status(500).json({ message: e.message }); }
}

export async function forgotPassword(req, res) {
  try {
    const user = await User.findOne({ email: (req.body.email || '').toLowerCase() });
    if (!user) return res.json({ message: 'If account exists, reset token generated', token: null });
    const token = Math.random().toString(36).slice(2) + Date.now().toString(36);
    user.resetToken = token; user.resetTokenExpiry = new Date(Date.now() + 3600000);
    await user.save();
    // In production, email token. For demo, return token.
    res.json({ message: 'Reset token generated (demo)', token });
  } catch (e) { res.status(500).json({ message: e.message }); }
}

export async function resetPassword(req, res) {
  try {
    const { token, password } = req.body;
    if (!token || !password) return res.status(400).json({ message: 'Token and password are required' });
    if (String(password).length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
    const user = await User.findOne({ resetToken: token, resetTokenExpiry: { $gt: new Date() } });
    if (!user) return res.status(400).json({ message: 'Invalid or expired token' });
    user.password = password; user.resetToken = undefined; user.resetTokenExpiry = undefined;
    await user.save();
    res.json({ message: 'Password reset successful' });
  } catch (e) { res.status(500).json({ message: e.message }); }
}
