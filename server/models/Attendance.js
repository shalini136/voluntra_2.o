import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  volunteerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Volunteer', required: true },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  checkInTime: { type: Date },
  checkOutTime: { type: Date },
  checkInPhoto: { type: String }, // Base64 or image URL
  checkOutPhoto: { type: String }, // Base64 or image URL
  checkInLocation: {
    lat: { type: Number },
    lng: { type: Number },
  },
  checkOutLocation: {
    lat: { type: Number },
    lng: { type: Number },
  },
  hoursLogged: { type: Number, default: 0 },
  status: { type: String, enum: ['checked_in', 'completed'], default: 'checked_in' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Attendance', attendanceSchema);
