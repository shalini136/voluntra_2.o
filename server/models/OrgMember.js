import mongoose from 'mongoose';

const orgMemberSchema = new mongoose.Schema({
  organizationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true },
  organizerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organizer', required: true },
  internalRole: {
    type: String,
    default: 'Member',
    // Examples: Admin, Event Manager, Volunteer Coordinator, Finance Lead, Logistics Lead, Media Lead, Member
  },
  status: { type: String, enum: ['pending', 'approved'], default: 'approved' },
  joinedAt: { type: Date, default: Date.now },
});

orgMemberSchema.index({ organizationId: 1, organizerId: 1 }, { unique: true });

export default mongoose.model('OrgMember', orgMemberSchema);
