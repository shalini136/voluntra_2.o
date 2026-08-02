import mongoose from 'mongoose';

const organizationSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  mission: { type: String, default: '' },
  logo: { type: String, default: '' }, // Base64 or URL
  category: { type: String, default: 'Community' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Organizer', required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Organization', organizationSchema);
