import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  sponsorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Sponsor' },
  donorName: { type: String, required: true },
  donorEmail: { type: String, required: true },
  amount: { type: Number, required: true },
  paymentId: { type: String, required: true },
  status: { type: String, enum: ['completed', 'pending'], default: 'completed' },
  message: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Donation', donationSchema);
