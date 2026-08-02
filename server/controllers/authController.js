import Volunteer from '../models/Volunteer.js';
import Organizer from '../models/Organizer.js';
import Sponsor from '../models/Sponsor.js';
import Certificate from '../models/Certificate.js';
import Application from '../models/Application.js';
import { generateToken } from '../config/jwt.js';
import Otp from '../models/Otp.js';
import { sendOtpEmail } from '../services/emailService.js';

export const sendRegistrationOtp = async (req, res, next) => {
  try {
    const { email, role } = req.body;
    if (!email || !role) return res.status(400).json({ success: false, message: 'Email and role required' });

    let existing;
    if (role === 'volunteer') existing = await Volunteer.findOne({ email });
    else if (role === 'organizer') existing = await Organizer.findOne({ email });
    else if (role === 'sponsor') existing = await Sponsor.findOne({ email });

    if (existing) return res.status(400).json({ success: false, message: 'Email is already registered' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await Otp.deleteMany({ email });
    await Otp.create({ email, otp });

    const emailSent = await sendOtpEmail(email, otp);
    if (!emailSent) return res.status(500).json({ success: false, message: 'Failed to send OTP email. Check SMTP settings.' });

    res.json({ success: true, message: 'OTP sent to email' });
  } catch (err) {
    next(err);
  }
};

export const verifyRegistrationOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const otpRecord = await Otp.findOne({ email, otp });
    if (!otpRecord) return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    
    // We do NOT delete OTP here so the actual registration endpoint can verify it too if we want, or we just trust the client 
    // Actually, let's delete it and return a short-lived token? 
    // It's a demo, so we'll just return success and let the client proceed to call register
    res.json({ success: true, message: 'OTP verified' });
  } catch (err) {
    next(err);
  }
};

export const registerVolunteer = async (req, res, next) => {
  try {
    const { name, email, phone, skills, interests, password } = req.body;
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }
    const existing = await Volunteer.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email is already registered' });
    }

    // Verify OTP on backend as well
    const otpRecord = await Otp.findOne({ email, otp: req.body.otp });
    if (!otpRecord) return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    await Otp.deleteOne({ _id: otpRecord._id });

    const volunteer = new Volunteer({ name, email, phone, skills: skills || [], interests: interests || [], password });
    await volunteer.save();

    const token = generateToken(volunteer, 'volunteer');
    res.status(201).json({
      success: true,
      message: 'Volunteer registered successfully',
      data: {
        token,
        volunteer: { id: volunteer._id, name: volunteer.name, email: volunteer.email, avatarInitials: volunteer.avatarInitials, role: 'volunteer' }
      }
    });
  } catch (err) {
    next(err);
  }
};

export const loginVolunteer = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const volunteer = await Volunteer.findOne({ email });
    if (!volunteer || !(await volunteer.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(volunteer, 'volunteer');
    res.json({
      success: true,
      message: 'Logged in successfully',
      data: {
        token,
        volunteer: { id: volunteer._id, name: volunteer.name, email: volunteer.email, avatarInitials: volunteer.avatarInitials, role: 'volunteer' }
      }
    });
  } catch (err) {
    next(err);
  }
};

export const getVolunteerDashboard = async (req, res, next) => {
  try {
    const { id } = req.params;
    const volunteer = await Volunteer.findById(id).select('-password');
    if (!volunteer) {
      return res.status(404).json({ success: false, message: 'Volunteer not found' });
    }

    // Certificates
    const certificates = await Certificate.find({ volunteerId: id }).sort({ issueDate: -1 });

    // Applications
    const applications = await Application.find({ volunteerId: id }).populate('eventId', 'title dateTime location status category');

    // Leaderboard ranking
    const allVolunteers = await Volunteer.find().sort({ totalHours: -1, eventsCompleted: -1 });
    const rankIndex = allVolunteers.findIndex(v => v._id.toString() === id);
    const rank = rankIndex !== -1 ? rankIndex + 1 : allVolunteers.length;

    // Leaderboard top 10
    const leaderboard = allVolunteers.slice(0, 10).map((v, idx) => ({
      rank: idx + 1,
      id: v._id,
      name: v.name,
      avatarInitials: v.avatarInitials,
      totalHours: v.totalHours,
      eventsCompleted: v.eventsCompleted
    }));

    res.json({
      success: true,
      data: {
        profile: volunteer,
        rank,
        certificates,
        applications,
        leaderboard
      }
    });
  } catch (err) {
    next(err);
  }
};

export const registerOrganizer = async (req, res, next) => {
  try {
    const { name, organizationName, email, phone, password } = req.body;
    if (!name || !organizationName || !email || !password || !phone) {
      return res.status(400).json({ success: false, message: 'Please fill in all fields' });
    }
    const existing = await Organizer.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email is already registered' });
    }

    const otpRecord = await Otp.findOne({ email, otp: req.body.otp });
    if (!otpRecord) return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    await Otp.deleteOne({ _id: otpRecord._id });

    const organizer = new Organizer({ name, organizationName, email, phone, password });
    await organizer.save();

    const token = generateToken(organizer, 'organizer');
    res.status(201).json({
      success: true,
      message: 'Organizer registered successfully',
      data: {
        token,
        organizer: { id: organizer._id, name: organizer.name, organizationName: organizer.organizationName, email: organizer.email, avatarInitials: organizer.avatarInitials, role: 'organizer' }
      }
    });
  } catch (err) {
    next(err);
  }
};

export const loginOrganizer = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const organizer = await Organizer.findOne({ email });
    if (!organizer || !(await organizer.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(organizer, 'organizer');
    res.json({
      success: true,
      message: 'Logged in successfully',
      data: {
        token,
        organizer: { id: organizer._id, name: organizer.name, organizationName: organizer.organizationName, email: organizer.email, avatarInitials: organizer.avatarInitials, role: 'organizer' }
      }
    });
  } catch (err) {
    next(err);
  }
};

export const registerSponsor = async (req, res, next) => {
  try {
    const { organizationName, contactPerson, email, phone, password } = req.body;
    if (!organizationName || !contactPerson || !email || !password || !phone) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
    }
    const existing = await Sponsor.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email is already registered' });
    }

    const otpRecord = await Otp.findOne({ email, otp: req.body.otp });
    if (!otpRecord) return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    await Otp.deleteOne({ _id: otpRecord._id });

    const sponsor = new Sponsor({ organizationName, contactPerson, email, phone, password });
    await sponsor.save();

    const token = generateToken(sponsor, 'sponsor');
    res.status(201).json({
      success: true,
      message: 'Sponsor registered successfully',
      data: {
        token,
        sponsor: { id: sponsor._id, organizationName: sponsor.organizationName, contactPerson: sponsor.contactPerson, email: sponsor.email, avatarInitials: sponsor.avatarInitials, role: 'sponsor' }
      }
    });
  } catch (err) {
    next(err);
  }
};

export const loginSponsor = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const sponsor = await Sponsor.findOne({ email });
    if (!sponsor || !(await sponsor.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(sponsor, 'sponsor');
    res.json({
      success: true,
      message: 'Logged in successfully',
      data: {
        token,
        sponsor: { id: sponsor._id, organizationName: sponsor.organizationName, contactPerson: sponsor.contactPerson, email: sponsor.email, avatarInitials: sponsor.avatarInitials, role: 'sponsor' }
      }
    });
  } catch (err) {
    next(err);
  }
};
