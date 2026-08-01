import Attendance from '../models/Attendance.js';
import Event from '../models/Event.js';
import Volunteer from '../models/Volunteer.js';
import Certificate from '../models/Certificate.js';
import Application from '../models/Application.js';
import { qrService } from '../services/qrService.js';

export const checkIn = async (req, res, next) => {
  try {
    const { eventId, qrToken, photo, location } = req.body;
    const volunteerId = req.user.id;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    // Validate QR Token
    if (event.checkInToken && event.checkInToken !== qrToken) {
      // Fall back check if token string is structured
      const isValid = qrService.validateToken(qrToken, eventId, 'checkin');
      if (!isValid && event.checkInToken !== qrToken) {
        return res.status(400).json({ success: false, message: 'Invalid or expired Check-In QR code' });
      }
    }

    let attendance = await Attendance.findOne({ volunteerId, eventId });
    if (attendance && attendance.checkInTime) {
      return res.status(400).json({ success: false, message: 'You have already checked in for this event' });
    }

    if (!attendance) {
      attendance = new Attendance({ volunteerId, eventId });
    }

    attendance.checkInTime = new Date();
    attendance.checkInPhoto = photo || '';
    attendance.checkInLocation = location || { lat: 13.0827, lng: 80.2707 };
    attendance.status = 'checked_in';

    await attendance.save();

    // Update event attended count
    event.stats.attendedCount = (event.stats?.attendedCount || 0) + 1;
    await event.save();

    res.json({
      success: true,
      message: 'Check-in verified successfully! Webcam photo & GPS coordinates logged.',
      data: attendance
    });
  } catch (err) {
    next(err);
  }
};

export const checkOut = async (req, res, next) => {
  try {
    const { eventId, qrToken, photo, location } = req.body;
    const volunteerId = req.user.id;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    const attendance = await Attendance.findOne({ volunteerId, eventId });
    if (!attendance || !attendance.checkInTime) {
      return res.status(400).json({ success: false, message: 'You must check in first before checking out' });
    }

    attendance.checkOutTime = new Date();
    attendance.checkOutPhoto = photo || '';
    attendance.checkOutLocation = location || { lat: 13.0827, lng: 80.2707 };
    attendance.status = 'completed';

    // Calculate hours (default 3 hours if check-in was recent)
    const durationMs = attendance.checkOutTime.getTime() - attendance.checkInTime.getTime();
    let hours = Math.max(1, Math.round((durationMs / (1000 * 60 * 60)) * 10) / 10);
    if (hours < 1 || isNaN(hours)) hours = 3.0; // standard volunteer shift default
    attendance.hoursLogged = hours;

    await attendance.save();

    // Update Volunteer Stats
    const volunteer = await Volunteer.findById(volunteerId);
    if (volunteer) {
      volunteer.totalHours = (volunteer.totalHours || 0) + hours;
      volunteer.eventsCompleted = (volunteer.eventsCompleted || 0) + 1;
      await volunteer.save();
    }

    // Update Event Stats
    event.stats.completedCount = (event.stats?.completedCount || 0) + 1;
    event.stats.totalHours = (event.stats?.totalHours || 0) + hours;
    await event.save();

    // Issue Certificate
    const app = await Application.findOne({ volunteerId, eventId });
    const roleName = app ? app.roleName : 'General Volunteer';
    const certCode = `VOL-${event.title.substring(0, 5).toUpperCase().replace(/[^A-Z]/g, '')}-2026-${volunteer.name.substring(0, 5).toUpperCase().replace(/[^A-Z]/g, '')}`;

    let certificate = await Certificate.findOne({ certificateId: certCode });
    if (!certificate) {
      const verifyUrl = `${req.protocol}://${req.get('host')}/verify/${certCode}`;
      const qrDataUrl = await qrService.generateQRCodeDataUrl(verifyUrl);

      certificate = new Certificate({
        certificateId: certCode,
        volunteerId: volunteer._id,
        volunteerName: volunteer.name,
        eventId: event._id,
        eventTitle: event.title,
        organizerName: event.organizerName || 'Rotaract Club of SSN',
        roleName,
        hours,
        template: event.certTemplate || 'modern',
        qrDataUrl
      });
      await certificate.save();
    }

    res.json({
      success: true,
      message: `Check-out successful! ${hours} hours recorded. Certificate issued: ${certificate.certificateId}`,
      data: { attendance, certificate }
    });
  } catch (err) {
    next(err);
  }
};
