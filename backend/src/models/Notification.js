import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: String,
  title: String,
  message: String,
  isRead: { type: Boolean, default: false },
  relatedRequest: { type: mongoose.Schema.Types.ObjectId, ref: 'ServiceRequest' }
}, { timestamps: true });
export default mongoose.model('Notification', schema);
