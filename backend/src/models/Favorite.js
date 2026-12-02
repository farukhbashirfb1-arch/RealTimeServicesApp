import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  seeker: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
schema.index({ seeker: 1, provider: 1 }, { unique: true });
export default mongoose.model('Favorite', schema);
