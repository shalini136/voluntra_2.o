import Application from '../models/Application.js';
import Event from '../models/Event.js';
import Volunteer from '../models/Volunteer.js';

// Get current volunteer's application for a specific event
export const getMyApplication = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const volunteerId = req.user.id;
    const application = await Application.findOne({ volunteerId, eventId });
    res.json({ success: true, data: application || null });
  } catch (err) {
    next(err);
  }
};
import { aiService } from '../services/aiService.js';

export const applyForRole = async (req, res, next) => {
  try {
    const { eventId, roleId } = req.body;
    const volunteerId = req.user.id;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    const role = event.roles.id(roleId) || event.roles.find(r => r._id.toString() === roleId || r.name === roleId);
    if (!role) return res.status(404).json({ success: false, message: 'Specified role not found' });

    const existing = await Application.findOne({ volunteerId, eventId, roleId: role._id });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already applied for this role' });
    }

    const volunteer = await Volunteer.findById(volunteerId);
    const { fitScore, reasoning } = await aiService.rankApplicant(volunteer, event, role.name);

    // Auto accept if role is open and headcount remaining
    const isAutoAccept = role.type === 'open' && role.filledHeadcount < role.requiredHeadcount;
    const initialStatus = isAutoAccept ? 'accepted' : 'pending';

    const application = new Application({
      volunteerId,
      eventId,
      roleId: role._id,
      roleName: role.name,
      status: initialStatus,
      fitScore,
      fitReasoning: reasoning
    });

    await application.save();

    if (isAutoAccept) {
      role.filledHeadcount = (role.filledHeadcount || 0) + 1;
      await event.save();
    }

    // Update registered count in event stats
    event.stats.registeredCount = (event.stats?.registeredCount || 0) + 1;
    await event.save();

    res.status(201).json({
      success: true,
      message: isAutoAccept ? 'Application auto-accepted (Open Role)' : 'Application submitted for organizer review',
      data: application
    });
  } catch (err) {
    next(err);
  }
};

export const getApplicantsForEvent = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const applications = await Application.find({ eventId })
      .populate('volunteerId', 'name email phone skills interests totalHours eventsCompleted avatarInitials')
      .sort({ fitScore: -1 });

    res.json({ success: true, data: applications });
  } catch (err) {
    next(err);
  }
};

export const acceptApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const application = await Application.findById(id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });

    application.status = 'accepted';
    await application.save();

    // Increment role headcount
    const event = await Event.findById(application.eventId);
    if (event) {
      const role = event.roles.id(application.roleId);
      if (role) {
        role.filledHeadcount = (role.filledHeadcount || 0) + 1;
        await event.save();
      }
    }

    res.json({ success: true, message: 'Applicant accepted', data: application });
  } catch (err) {
    next(err);
  }
};

export const rejectApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const application = await Application.findById(id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });

    application.status = 'rejected';
    await application.save();

    res.json({ success: true, message: 'Applicant rejected', data: application });
  } catch (err) {
    next(err);
  }
};

export const confirmPreEventAttendance = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { response } = req.body; // 'yes' or 'no'
    const application = await Application.findById(id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });

    application.preEventConfirmed = response;
    
    if (response === 'no') {
      application.status = 'rejected';
      // Auto promote waitlisted applicant if available
      const waitlisted = await Application.findOne({
        eventId: application.eventId,
        roleId: application.roleId,
        status: 'pending'
      }).sort({ fitScore: -1 });

      if (waitlisted) {
        waitlisted.status = 'accepted';
        await waitlisted.save();
      }
    }

    await application.save();

    res.json({
      success: true,
      message: response === 'yes' ? 'Attendance confirmed! See you at the event.' : 'Response recorded. Next waitlisted volunteer notified.',
      data: application
    });
  } catch (err) {
    next(err);
  }
};
