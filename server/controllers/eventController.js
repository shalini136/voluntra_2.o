import Event from '../models/Event.js';
import Organizer from '../models/Organizer.js';
import Message from '../models/Message.js';
import Attendance from '../models/Attendance.js';
import Certificate from '../models/Certificate.js';
import Application from '../models/Application.js';
import Volunteer from '../models/Volunteer.js';
import { qrService } from '../services/qrService.js';
import { aiService } from '../services/aiService.js';
import { pdfService } from '../services/pdfService.js';
import Feed from '../models/Feed.js';
import OrgMember from '../models/OrgMember.js';
import Organization from '../models/Organization.js';

export const createEvent = async (req, res, next) => {
  try {
    const { title, description, dateTime, location, category, roles, certTemplate, status } = req.body;
    const organizer = await Organizer.findById(req.user.id);
    if (!organizer) return res.status(404).json({ success: false, message: 'Organizer account not found' });

    const newEvent = new Event({
      title,
      description,
      dateTime: dateTime || new Date(),
      location: typeof location === 'string' ? { address: location } : location,
      category: category || 'Community',
      organizerId: organizer._id,
      organizerName: organizer.organizationName || organizer.name,
      roles: roles || [],
      certTemplate: certTemplate || 'modern',
      status: status || 'draft'
    });

    // Resolve organization membership
    const membership = await OrgMember.findOne({ organizerId: organizer._id, status: 'approved' }).populate('organizationId');
    if (membership?.organizationId) {
      newEvent.organizationId = membership.organizationId._id;
      newEvent.organizationName = membership.organizationId.name;
    }

    await newEvent.save();

    // Increment organizer event count
    organizer.totalEventsRun = (organizer.totalEventsRun || 0) + 1;
    await organizer.save();

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: newEvent
    });
  } catch (err) {
    next(err);
  }
};

export const publishEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    if (event.organizerId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized event operation' });
    }

    event.status = 'published';
    await event.save();

    res.json({ success: true, message: 'Event published successfully', data: event });
  } catch (err) {
    next(err);
  }
};

export const getEvents = async (req, res, next) => {
  try {
    const { status, category, search } = req.query;
    let query = {};
    if (status) query.status = status;
    if (category && category !== 'All') query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'location.address': { $regex: search, $options: 'i' } }
      ];
    }

    const events = await Event.find(query).sort({ dateTime: 1 });
    res.json({ success: true, data: events });
  } catch (err) {
    next(err);
  }
};

export const getEventById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, data: event });
  } catch (err) {
    next(err);
  }
};

export const getOrganizerDashboard = async (req, res, next) => {
  try {
    const organizerId = req.user.id;
    const organizer = await Organizer.findById(organizerId).select('-password');
    const events = await Event.find({ organizerId }).sort({ createdAt: -1 });

    const totalEvents = events.length;
    let totalVolunteers = 0;
    let totalHours = 0;

    events.forEach(e => {
      totalVolunteers += (e.stats?.attendedCount || 0);
      totalHours += (e.stats?.totalHours || 0);
    });

    res.json({
      success: true,
      data: {
        organizer,
        stats: {
          totalEventsRun: totalEvents,
          totalVolunteersEngaged: organizer.totalVolunteersEngaged || totalVolunteers,
          totalHoursGenerated: organizer.totalHoursGenerated || totalHours
        },
        events
      }
    });
  } catch (err) {
    next(err);
  }
};

export const startEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    // Generate Check-In QR Token
    const checkInToken = qrService.generateSessionToken(event._id, 'checkin');
    event.checkInToken = checkInToken;
    event.activeQrType = 'checkin';
    event.status = 'live';
    await event.save();

    // Broadcast message to Chat
    const systemMsg = new Message({
      eventId: event._id,
      senderId: 'SYSTEM',
      senderName: 'Event Control Room',
      senderRole: 'system',
      text: '🟢 Event has started! Check-in QR code is now live.',
      systemEvent: 'qr_checkin',
      qrToken: checkInToken
    });
    await systemMsg.save();

    res.json({
      success: true,
      message: 'Event started & Check-In QR broadcasted to chat',
      data: { event, checkInToken }
    });
  } catch (err) {
    next(err);
  }
};

export const endEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    // Generate Check-Out QR Token
    const checkOutToken = qrService.generateSessionToken(event._id, 'checkout');
    event.checkOutToken = checkOutToken;
    event.activeQrType = 'checkout';
    event.status = 'closed';
    await event.save();

    // Broadcast message to Chat
    const systemMsg = new Message({
      eventId: event._id,
      senderId: 'SYSTEM',
      senderName: 'Event Control Room',
      senderRole: 'system',
      text: '🔴 Event has concluded! Scan Check-out QR to complete your session.',
      systemEvent: 'qr_checkout',
      qrToken: checkOutToken
    });
    await systemMsg.save();

    // Auto-generate community feed post
    try {
      const summary = await aiService.generateFeedPost(event, event.stats || {});
      const feedPost = new Feed({
        eventId: event._id,
        title: event.title,
        organizationName: event.organizerName || 'Civic Organization',
        summary,
        volunteersCount: event.stats?.completedCount || 0,
        hoursLogged: event.stats?.totalHours || 0
      });
      await feedPost.save();
    } catch (feedErr) {
      console.error('[EventController] Feed post generation failed:', feedErr);
    }

    res.json({
      success: true,
      message: 'Event ended & Check-Out QR broadcasted',
      data: { event, checkOutToken }
    });
  } catch (err) {
    next(err);
  }
};

export const generateReport = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    const attendanceRecords = await Attendance.find({ eventId: id }).populate('volunteerId');
    const reportText = await aiService.generateEventReport(event, attendanceRecords, event.stats || {});

    event.reportText = reportText;
    await event.save();

    res.json({ success: true, message: 'AI Event Report generated', data: { reportText } });
  } catch (err) {
    next(err);
  }
};

export const downloadReportPDF = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    const html = pdfService.generateReportHTML(event, event.reportText);
    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  } catch (err) {
    next(err);
  }
};
