import mongoose from 'mongoose';

const sponsorshipRequestSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  sponsorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Sponsor', required: true },
  organizerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organizer', required: true },
  status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
  aiReason: { type: String },
  requestedAmount: { type: Number, default: 5000 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('SponsorshipRequest', sponsorshipRequestSchema);
