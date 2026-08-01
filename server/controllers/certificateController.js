import Certificate from '../models/Certificate.js';
import Attendance from '../models/Attendance.js';
import Event from '../models/Event.js';
import Volunteer from '../models/Volunteer.js';
import Application from '../models/Application.js';
import { qrService } from '../services/qrService.js';

export const verifyCertificate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const certificate = await Certificate.findOne({ certificateId: id.toUpperCase() });
    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: 'Certificate not found. The verification ID does not match any official record.'
      });
    }

    res.json({
      success: true,
      message: 'Certificate verified successfully',
      data: certificate
    });
  } catch (err) {
    next(err);
  }
};

export const batchGenerateCertificates = async (req, res, next) => {
  try {
    const { eventId } = req.body;
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    const attendanceRecords = await Attendance.find({ eventId, status: { $in: ['checked_in', 'completed'] } }).populate('volunteerId');
    const generated = [];

    for (const record of attendanceRecords) {
      if (!record.volunteerId) continue;
      const volunteer = record.volunteerId;
      const app = await Application.findOne({ volunteerId: volunteer._id, eventId });
      const roleName = app ? app.roleName : 'General Volunteer';
      const certCode = `VOL-${event.title.substring(0, 5).toUpperCase().replace(/[^A-Z]/g, '')}-2026-${volunteer.name.substring(0, 5).toUpperCase().replace(/[^A-Z]/g, '')}`;

      let cert = await Certificate.findOne({ certificateId: certCode });
      if (!cert) {
        const verifyUrl = `${req.protocol}://${req.get('host')}/verify/${certCode}`;
        const qrDataUrl = await qrService.generateQRCodeDataUrl(verifyUrl);

        cert = new Certificate({
          certificateId: certCode,
          volunteerId: volunteer._id,
          volunteerName: volunteer.name,
          eventId: event._id,
          eventTitle: event.title,
          organizerName: event.organizerName || 'Rotaract Club of SSN',
          roleName,
          hours: record.hoursLogged || 3.0,
          template: event.certTemplate || 'modern',
          qrDataUrl
        });
        await cert.save();
      }
      generated.push(cert);
    }

    res.json({
      success: true,
      message: `Batch generated ${generated.length} certificates`,
      data: generated
    });
  } catch (err) {
    next(err);
  }
};
