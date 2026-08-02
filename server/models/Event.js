import mongoose from 'mongoose';

const roleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  requiredHeadcount: { type: Number, required: true, default: 1 },
  filledHeadcount: { type: Number, default: 0 },
  type: { type: String, enum: ['open', 'mandatory'], default: 'open' } // 'open' = auto-accept, 'mandatory' = review required
});

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  dateTime: { type: Date, required: true },
  location: {
    address: { type: String, required: true },
    lat: { type: Number, default: 13.0827 },
    lng: { type: Number, default: 80.2707 },
  },
  category: { type: String, required: true, default: 'Community' },
  organizerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organizer', required: true },
  organizerName: { type: String }, // kept for display fallback
  organizationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', default: null },
  organizationName: { type: String, default: '' }, // denormalized for fast reads
  status: { type: String, enum: ['draft', 'published', 'live', 'closed'], default: 'draft' },
  roles: [roleSchema],
  certTemplate: { type: String, enum: ['classic', 'modern', 'gold'], default: 'modern' },
  checkInToken: { type: String, default: null },
  checkOutToken: { type: String, default: null },
  activeQrType: { type: String, enum: ['none', 'checkin', 'checkout'], default: 'none' },
  totalFundsRaised: { type: Number, default: 0 },
  stats: {
    registeredCount: { type: Number, default: 0 },
    attendedCount: { type: Number, default: 0 },
    completedCount: { type: Number, default: 0 },
    totalHours: { type: Number, default: 0 }
  },
  reportText: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Event', eventSchema);
