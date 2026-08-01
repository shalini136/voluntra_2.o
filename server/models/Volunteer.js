import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const volunteerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  skills: [{ type: String }],
  interests: [{ type: String }],
  password: { type: String, required: true },
  avatarInitials: { type: String },
  totalHours: { type: Number, default: 0 },
  eventsCompleted: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

volunteerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  if (!this.avatarInitials && this.name) {
    const parts = this.name.split(' ');
    this.avatarInitials = parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].substring(0, 2).toUpperCase();
  }
  next();
});

volunteerSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('Volunteer', volunteerSchema);
