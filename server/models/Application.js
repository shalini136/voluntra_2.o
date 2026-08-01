import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  volunteerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Volunteer', required: true },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  roleId: { type: String, required: true },
  roleName: { type: String, required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected', 'waitlisted'], default: 'pending' },
  fitScore: { type: Number, default: 85 }, // 0 to 100
  fitReasoning: { type: String, default: 'Matches skill set and availability' },
  preEventConfirmed: { type: String, enum: ['pending', 'yes', 'no'], default: 'pending' },
  appliedAt: { type: Date, default: Date.now },
});

export default mongoose.model('Application', applicationSchema);
