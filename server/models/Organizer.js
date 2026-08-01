import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const organizerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  organizationName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  avatarInitials: { type: String },
  totalEventsRun: { type: Number, default: 0 },
  totalVolunteersEngaged: { type: Number, default: 0 },
  totalHoursGenerated: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

organizerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  if (!this.avatarInitials && (this.organizationName || this.name)) {
    const target = this.organizationName || this.name;
    const parts = target.split(' ');
    this.avatarInitials = parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].substring(0, 2).toUpperCase();
  }
  next();
});

organizerSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('Organizer', organizerSchema);
