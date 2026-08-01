import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  senderId: { type: String, required: true },
  senderName: { type: String, required: true },
  senderRole: { type: String, enum: ['volunteer', 'organizer', 'system'], required: true },
  text: { type: String, required: true },
  systemEvent: { type: String, enum: ['none', 'qr_checkin', 'qr_checkout', 'notice'], default: 'none' },
  qrToken: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Message', messageSchema);
