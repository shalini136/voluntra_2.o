import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
  certificateId: { type: String, required: true, unique: true }, // e.g. VOL-BEACH-2026-PRIYA
  volunteerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Volunteer', required: true },
  volunteerName: { type: String, required: true },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  eventTitle: { type: String, required: true },
  organizerName: { type: String, required: true },
  roleName: { type: String, required: true },
  hours: { type: Number, required: true },
  issueDate: { type: Date, default: Date.now },
  template: { type: String, default: 'modern' },
  qrDataUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Certificate', certificateSchema);
