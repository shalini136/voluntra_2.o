import Organization from '../models/Organization.js';
import OrgMember from '../models/OrgMember.js';
import JoinRequest from '../models/JoinRequest.js';
import Event from '../models/Event.js';
import Organizer from '../models/Organizer.js';
import SponsorshipRequest from '../models/SponsorshipRequest.js';
import Donation from '../models/Donation.js';
import Attendance from '../models/Attendance.js';

// POST /api/organizations — create new org, creator becomes Admin member
export const createOrganization = async (req, res, next) => {
  try {
    const { name, mission, category, logo } = req.body;
    const organizerId = req.user.id;

    if (!name) return res.status(400).json({ success: false, message: 'Organization name is required' });

    const existing = await Organization.findOne({ name: { $regex: `^${name}$`, $options: 'i' } });
    if (existing) return res.status(409).json({ success: false, message: 'An organization with this name already exists' });

    const org = new Organization({ name, mission: mission || '', category: category || 'Community', logo: logo || '', createdBy: organizerId });
    await org.save();

    // Make creator an Admin member
    await OrgMember.create({ organizationId: org._id, organizerId, internalRole: 'Admin', status: 'approved' });

    res.status(201).json({ success: true, message: 'Organization created successfully', data: org });
  } catch (err) {
    next(err);
  }
};

// GET /api/organizations?search= — search orgs
export const searchOrganizations = async (req, res, next) => {
  try {
    const { search } = req.query;
    const query = search ? { name: { $regex: search, $options: 'i' } } : {};
    const orgs = await Organization.find(query).limit(20);
    res.json({ success: true, data: orgs });
  } catch (err) {
    next(err);
  }
};

// GET /api/organizations/mine — get org the current organizer belongs to
export const getMyOrganization = async (req, res, next) => {
  try {
    const organizerId = req.user.id;
    const membership = await OrgMember.findOne({ organizerId, status: 'approved' }).populate('organizationId');
    if (!membership) return res.json({ success: true, data: null });
    res.json({ success: true, data: membership.organizationId, internalRole: membership.internalRole });
  } catch (err) {
    next(err);
  }
};

// POST /api/organizations/:id/join-request
export const createJoinRequest = async (req, res, next) => {
  try {
    const { id } = req.params;
    const organizerId = req.user.id;

    // Check already a member
    const alreadyMember = await OrgMember.findOne({ organizationId: id, organizerId });
    if (alreadyMember) return res.status(409).json({ success: false, message: 'Already a member of this organization' });

    // Check existing pending request
    const existing = await JoinRequest.findOne({ organizationId: id, organizerId, status: 'pending' });
    if (existing) return res.status(409).json({ success: false, message: 'A pending join request already exists' });

    const jreq = await JoinRequest.create({ organizationId: id, organizerId });
    res.status(201).json({ success: true, message: 'Join request sent. An admin will review it shortly.', data: jreq });
  } catch (err) {
    next(err);
  }
};

// GET /api/organizations/:id/join-requests — get pending join requests (Admin only)
export const getPendingJoinRequests = async (req, res, next) => {
  try {
    const { id } = req.params;
    const organizerId = req.user.id;

    const adminMembership = await OrgMember.findOne({ organizationId: id, organizerId, internalRole: 'Admin' });
    if (!adminMembership) return res.status(403).json({ success: false, message: 'Only org Admins can view join requests' });

    const requests = await JoinRequest.find({ organizationId: id, status: 'pending' })
      .populate('organizerId', 'name organizationName email avatarInitials');
    res.json({ success: true, data: requests });
  } catch (err) {
    next(err);
  }
};

// POST /api/organizations/:id/join-requests/:reqId/approve
export const approveJoinRequest = async (req, res, next) => {
  try {
    const { id, reqId } = req.params;
    const adminId = req.user.id;

    const adminMembership = await OrgMember.findOne({ organizationId: id, organizerId: adminId, internalRole: 'Admin' });
    if (!adminMembership) return res.status(403).json({ success: false, message: 'Only org Admins can approve join requests' });

    const jreq = await JoinRequest.findById(reqId);
    if (!jreq) return res.status(404).json({ success: false, message: 'Join request not found' });

    jreq.status = 'approved';
    await jreq.save();

    await OrgMember.create({
      organizationId: id,
      organizerId: jreq.organizerId,
      internalRole: 'Member',
      status: 'approved'
    });

    res.json({ success: true, message: 'Join request approved. Member added to organization.' });
  } catch (err) {
    next(err);
  }
};

// GET /api/organizations/:id/dashboard
export const getOrganizationDashboard = async (req, res, next) => {
  try {
    const { id } = req.params;
    const org = await Organization.findById(id);
    if (!org) return res.status(404).json({ success: false, message: 'Organization not found' });

    const members = await OrgMember.find({ organizationId: id, status: 'approved' })
      .populate('organizerId', 'name organizationName email avatarInitials totalHoursGenerated totalEventsRun');

    const events = await Event.find({ organizationId: id }).sort({ dateTime: -1 });
    const now = new Date();
    const upcoming = events.filter(e => new Date(e.dateTime) > now && e.status === 'published');
    const ongoing = events.filter(e => e.status === 'live');
    const completed = events.filter(e => e.status === 'closed');

    // Stats
    let totalVolunteers = 0, totalHours = 0, totalFunds = 0;
    events.forEach(e => {
      totalVolunteers += e.stats?.attendedCount || 0;
      totalHours += e.stats?.totalHours || 0;
      totalFunds += e.totalFundsRaised || 0;
    });

    // Sponsors
    const eventIds = events.map(e => e._id);
    const sponsors = await SponsorshipRequest.find({ eventId: { $in: eventIds }, status: 'accepted' })
      .populate('sponsorId', 'organizationName avatarInitials totalDonated');

    res.json({
      success: true,
      data: {
        org,
        members,
        events: { upcoming, ongoing, completed },
        stats: {
          totalEvents: events.length,
          totalVolunteers,
          totalHours,
          totalFunds
        },
        sponsors
      }
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/organizations/:id/members/:memberId/role — update member's internal role
export const updateMemberRole = async (req, res, next) => {
  try {
    const { id, memberId } = req.params;
    const { internalRole } = req.body;
    const adminId = req.user.id;

    const adminMembership = await OrgMember.findOne({ organizationId: id, organizerId: adminId, internalRole: 'Admin' });
    if (!adminMembership) return res.status(403).json({ success: false, message: 'Only org Admins can update member roles' });

    const member = await OrgMember.findOne({ organizationId: id, organizerId: memberId });
    if (!member) return res.status(404).json({ success: false, message: 'Member not found' });

    member.internalRole = internalRole;
    await member.save();

    res.json({ success: true, message: `Role updated to ${internalRole}`, data: member });
  } catch (err) {
    next(err);
  }
};
