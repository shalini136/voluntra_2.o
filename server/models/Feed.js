import mongoose from 'mongoose';

const feedSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  title: { type: String, required: true },
  organizationName: { type: String, required: true },
  summary: { type: String, required: true },
  volunteersCount: { type: Number, default: 0 },
  hoursLogged: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Feed', feedSchema);
