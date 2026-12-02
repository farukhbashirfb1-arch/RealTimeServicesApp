import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  seeker: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  address: String,
  location: { lat: Number, lng: Number },
  budgetMin: Number,
  budgetMax: Number,
  status: { type: String, enum: ['open', 'assigned', 'in_progress', 'completed', 'cancelled'], default: 'open' },
  selectedBid: { type: mongoose.Schema.Types.ObjectId, ref: 'Bid' },
  selectedProvider: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('ServiceRequest', schema);
