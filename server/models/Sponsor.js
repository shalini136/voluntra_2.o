import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const sponsorSchema = new mongoose.Schema({
  organizationName: { type: String, required: true },
  contactPerson: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  avatarInitials: { type: String },
  totalDonated: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

sponsorSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  if (!this.avatarInitials && this.organizationName) {
    const parts = this.organizationName.split(' ');
    this.avatarInitials = parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].substring(0, 2).toUpperCase();
  }
  next();
});

sponsorSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('Sponsor', sponsorSchema);
