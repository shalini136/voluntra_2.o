import Volunteer from './models/Volunteer.js';
import Organizer from './models/Organizer.js';
import Sponsor from './models/Sponsor.js';
import Event from './models/Event.js';
import Application from './models/Application.js';
import Attendance from './models/Attendance.js';
import Certificate from './models/Certificate.js';
import Donation from './models/Donation.js';
import SponsorshipRequest from './models/SponsorshipRequest.js';
import Message from './models/Message.js';
import Organization from './models/Organization.js';
import OrgMember from './models/OrgMember.js';
import { qrService } from './services/qrService.js';

export const seedDatabase = async () => {
  try {
    const count = await Event.countDocuments();
    if (count > 0) {
      console.log('[Seed] Database already contains records. Skipping seed.');
      return;
    }

    console.log('[Seed] Seeding coherent story data...');

    // 1. Create Organizer: Rotaract Club of SSN
    const organizer = new Organizer({
      name: 'Rotaract Admin',
      organizationName: 'Rotaract Club of SSN',
      email: 'rotaract@ssn.edu',
      phone: '+91 98765 43210',
      password: 'password123', // Will be hashed by pre-save
      avatarInitials: 'RC',
      totalEventsRun: 1,
      totalVolunteersEngaged: 103,
      totalHoursGenerated: 309
    });
    await organizer.save();

    // 1b. Create Organization: Rotaract Club of SSN
    const org = new Organization({
      name: 'Rotaract Club of SSN',
      mission: 'Empowering youth-led civic action through community service, environmental stewardship, and transparent volunteer engagement.',
      category: 'Social Service',
      createdBy: organizer._id
    });
    await org.save();

    // Make the organizer an Admin member
    await OrgMember.create({
      organizationId: org._id,
      organizerId: organizer._id,
      internalRole: 'Admin',
      status: 'approved'
    });

    // 2. Create Volunteer: Priya
    const volunteerPriya = new Volunteer({
      name: 'Priya Sharma',
      email: 'priya@example.com',
      phone: '+91 91234 56789',
      skills: ['Logistics', 'Team Management', 'First Aid', 'Event Setup'],
      interests: ['Environment', 'Beach Conservation', 'Civic Action'],
      password: 'password123',
      avatarInitials: 'PS',
      totalHours: 18.5,
      eventsCompleted: 4
    });
    await volunteerPriya.save();

    // 3. Additional Leaderboard Volunteers
    const v2 = new Volunteer({ name: 'Aarav Patel', email: 'aarav@example.com', phone: '+91 98888 11111', skills: ['Crowd Control'], interests: ['Environment'], password: 'password123', avatarInitials: 'AP', totalHours: 42, eventsCompleted: 9 });
    const v3 = new Volunteer({ name: 'Kavya Nair', email: 'kavya@example.com', phone: '+91 98888 22222', skills: ['Social Media'], interests: ['Education'], password: 'password123', avatarInitials: 'KN', totalHours: 31, eventsCompleted: 7 });
    const v4 = new Volunteer({ name: 'Rohan Gupta', email: 'rohan@example.com', phone: '+91 98888 33333', skills: ['Logistics'], interests: ['Community'], password: 'password123', avatarInitials: 'RG', totalHours: 24, eventsCompleted: 5 });
    await Promise.all([v2.save(), v3.save(), v4.save()]);

    // 4. Create Sponsor: EcoSolutions Ltd
    const sponsor = new Sponsor({
      organizationName: 'EcoSolutions Ltd',
      contactPerson: 'Vikram Sundaram',
      email: 'contact@ecosolutions.com',
      phone: '+91 44 2345 6789',
      password: 'password123',
      avatarInitials: 'ES',
      totalDonated: 6420
    });
    await sponsor.save();

    // 5. Create Event: Beach Cleanup Drive
    const beachEvent = new Event({
      title: 'Beach Cleanup Drive',
      description: 'Join Rotaract SSN for our annual coastal restoration initiative at Kovalam Beach. We will collect, sort, and responsibly recycle marine plastic debris, protect coastal wildlife habitats, and record transparent volunteer service hours.',
      dateTime: new Date(Date.now() - 86400000 * 2), // 2 days ago
      location: {
        address: 'Kovalam Beach Shore, ECR Highway, Chennai',
        lat: 12.7915,
        lng: 80.2526
      },
      category: 'Environment',
      organizerId: organizer._id,
      organizerName: organizer.organizationName,
      organizationId: org._id,
      organizationName: org.name,
      status: 'closed',
      certTemplate: 'modern',
      totalFundsRaised: 6420,
      roles: [
        { name: 'Logistics Coordinator', description: 'Distribution of gloves, trash bags, and safety equipment.', requiredHeadcount: 10, filledHeadcount: 10, type: 'mandatory' },
        { name: 'On-Ground Cleaners', description: 'Marine waste collection along designated shoreline sectors.', requiredHeadcount: 100, filledHeadcount: 90, type: 'open' },
        { name: 'Waste Audit Lead', description: 'Categorizing recyclable vs non-recyclable debris.', requiredHeadcount: 10, filledHeadcount: 3, type: 'mandatory' }
      ],
      stats: {
        registeredCount: 120,
        attendedCount: 103,
        completedCount: 95,
        totalHours: 309
      },
      reportText: `# OFFICIAL IMPACT REPORT
**Event:** Beach Cleanup Drive
**Organizer:** Rotaract Club of SSN
**Location:** Kovalam Beach Shore, Chennai

### KEY HIGHLIGHTS & AUDIT
- **Registered Volunteers:** 120
- **Verified Attendees:** 103 (via QR + GPS verification)
- **Completed Volunteers:** 95
- **Total Hours Contributed:** 309 Hours
- **Waste Recovered:** 480 kg plastic, 120 kg glass and ropes
- **Sponsorship & Donations Raised:** ₹6,420

All checked-out participants have received blockchain-verifiable digital certificates.`
    });
    await beachEvent.save();

    // 6. Application for Priya
    const logisticsRole = beachEvent.roles[0];
    const priyaApp = new Application({
      volunteerId: volunteerPriya._id,
      eventId: beachEvent._id,
      roleId: logisticsRole._id,
      roleName: logisticsRole.name,
      status: 'accepted',
      fitScore: 96,
      fitReasoning: 'Strong fit — 3 prior logistics roles, 100% attendance rate',
      preEventConfirmed: 'yes'
    });
    await priyaApp.save();

    // 7. Attendance Record for Priya
    const attendancePriya = new Attendance({
      volunteerId: volunteerPriya._id,
      eventId: beachEvent._id,
      checkInTime: new Date(Date.now() - 86400000 * 2),
      checkOutTime: new Date(Date.now() - 86400000 * 2 + 10800000), // +3 hours
      checkInPhoto: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23F2547A"/><text x="50" y="55" font-size="20" text-anchor="middle" fill="white">PRIYA</text></svg>',
      checkOutPhoto: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23F59E0B"/><text x="50" y="55" font-size="20" text-anchor="middle" fill="white">CHECKOUT</text></svg>',
      checkInLocation: { lat: 12.7915, lng: 80.2526 },
      checkOutLocation: { lat: 12.7915, lng: 80.2526 },
      hoursLogged: 3.0,
      status: 'completed'
    });
    await attendancePriya.save();

    // 8. Certificate for Priya
    const certCode = 'VOL-BEACH-2026-PRIYA';
    const qrDataUrl = await qrService.generateQRCodeDataUrl(`http://localhost:5173/verify/${certCode}`);
    const priyaCert = new Certificate({
      certificateId: certCode,
      volunteerId: volunteerPriya._id,
      volunteerName: volunteerPriya.name,
      eventId: beachEvent._id,
      eventTitle: beachEvent.title,
      organizerName: beachEvent.organizerName,
      roleName: logisticsRole.name,
      hours: 3.0,
      template: 'modern',
      qrDataUrl
    });
    await priyaCert.save();

    // 9. Sponsorship Request & Donation
    const spReq = new SponsorshipRequest({
      eventId: beachEvent._id,
      sponsorId: sponsor._id,
      organizerId: organizer._id,
      status: 'accepted',
      requestedAmount: 5000,
      aiReason: 'EcoSolutions matches coastal cleanup objectives perfectly.'
    });
    await spReq.save();

    const donation = new Donation({
      eventId: beachEvent._id,
      sponsorId: sponsor._id,
      donorName: 'EcoSolutions Ltd',
      donorEmail: 'contact@ecosolutions.com',
      amount: 6420,
      paymentId: 'PAY-ECO-6420-BEACH',
      status: 'completed',
      message: 'Proud to fund coastal plastic recovery and verified community service.'
    });
    await donation.save();

    // 10. Sample Messages in Chat
    const msg1 = new Message({
      eventId: beachEvent._id,
      senderId: organizer._id,
      senderName: organizer.organizationName,
      senderRole: 'organizer',
      text: 'Welcome volunteers! Please assemble at Sector 2 near Kovalam pier at 7:00 AM.'
    });
    const msg2 = new Message({
      eventId: beachEvent._id,
      senderId: volunteerPriya._id,
      senderName: volunteerPriya.name,
      senderRole: 'volunteer',
      text: 'Logistics kits, gloves, and water stations are all set up!'
    });
    const msg3 = new Message({
      eventId: beachEvent._id,
      senderId: 'SYSTEM',
      senderName: 'Control Room',
      senderRole: 'system',
      text: '🟢 Check-in QR code active. Please scan using your Voluntra scanner.',
      systemEvent: 'qr_checkin',
      qrToken: qrService.generateSessionToken(beachEvent._id, 'checkin')
    });
    await Promise.all([msg1.save(), msg2.save(), msg3.save()]);

    console.log('[Seed] Database successfully seeded with Priya, Rotaract SSN, Beach Cleanup Drive (₹6,420 raised)!');
  } catch (err) {
    console.error('[Seed] Error seeding database:', err);
  }
};
