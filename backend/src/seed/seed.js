import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import ServiceRequest from '../models/ServiceRequest.js';
import Bid from '../models/Bid.js';
import Notification from '../models/Notification.js';
import Review from '../models/Review.js';
import Category from '../models/Category.js';
import Ticket from '../models/Ticket.js';
import Favorite from '../models/Favorite.js';

await connectDB();
await Promise.all([User.deleteMany({}), ServiceRequest.deleteMany({}), Bid.deleteMany({}), Notification.deleteMany({}), Review.deleteMany({}), Category.deleteMany({}), Ticket.deleteMany({}), Favorite.deleteMany({})]);

const seeker = await User.create({ name: 'Demo Seeker', email: 'seeker@demo.com', password: 'Password123!', role: 'seeker', phone: '0300-0000001', address: 'Lahore', location: { lat: 31.5204, lng: 74.3587 } });
const provider = await User.create({ name: 'Demo Provider', email: 'provider@demo.com', password: 'Password123!', role: 'provider', phone: '0300-0000002', address: 'Lahore', location: { lat: 31.53, lng: 74.35 }, skills: ['Plumbing', 'Electrical'], ratingAvg: 4.5, ratingCount: 10 });
const provider2 = await User.create({ name: 'Ali Services', email: 'provider2@demo.com', password: 'Password123!', role: 'provider', phone: '0300-0000003', address: 'Gulberg Lahore', location: { lat: 31.50, lng: 74.34 }, skills: ['Plumbing'], ratingAvg: 4.2, ratingCount: 6 });
const admin = await User.create({ name: 'Admin User', email: 'admin@demo.com', password: 'Password123!', role: 'admin', phone: '0300-0000000', address: 'PUCIT Lahore' });

const req1 = await ServiceRequest.create({ seeker: seeker._id, category: 'Plumbing', title: 'Fix kitchen sink leak', description: 'Kitchen sink is leaking and needs urgent repair.', address: 'Model Town, Lahore', location: { lat: 31.4833, lng: 74.3167 }, budgetMin: 2000, budgetMax: 5000, status: 'open' });
await Bid.create({ request: req1._id, provider: provider._id, amount: 3000, proposal: 'Can fix within 2 hours. Includes parts.', estimatedDuration: '2 hours' });
await Bid.create({ request: req1._id, provider: provider2._id, amount: 2500, proposal: 'Experienced plumber, same-day service.', estimatedDuration: '3 hours' });
await Notification.create({ user: seeker._id, type: 'seed', title: 'Welcome', message: 'Demo data loaded for Real Time Services App.' });
await Category.insertMany([
  {name:'Plumbing',description:'Pipes, leaks, fixtures'}, {name:'Electrical',description:'Wiring, repairs, installations'},
  {name:'Cleaning',description:'Home and office cleaning'}, {name:'Carpentry',description:'Woodwork and furniture'},
  {name:'AC Repair',description:'Cooling and appliance service'}, {name:'Painting',description:'Interior and exterior painting'},
  {name:'IT Support',description:'Computer and network support'}, {name:'Moving',description:'Packing and moving services'}
]);
await Ticket.create({ user: seeker._id, subject:'Need help posting request', message:'How do I add location?', status:'open', priority:'low' });
await Favorite.create({ seeker: seeker._id, provider: provider._id });

console.log('Seed complete');
console.log('Seeker: seeker@demo.com / Password123!');
console.log('Provider: provider@demo.com / Password123!');
console.log('Admin: admin@demo.com / Password123!');
await mongoose.disconnect();
