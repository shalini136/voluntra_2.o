import Donation from '../models/Donation.js';
import Event from '../models/Event.js';
import Sponsor from '../models/Sponsor.js';

export const createDonation = async (req, res, next) => {
  try {
    const { eventId, donorName, donorEmail, amount, message, sponsorId } = req.body;
    if (!eventId || !donorName || !donorEmail || !amount) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    const paymentId = `PAY-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const donation = new Donation({
      eventId,
      sponsorId: sponsorId || null,
      donorName,
      donorEmail,
      amount: Number(amount),
      paymentId,
      message: message || '',
      status: 'completed'
    });

    await donation.save();

    // Update running total for event
    event.totalFundsRaised = (event.totalFundsRaised || 0) + Number(amount);
    await event.save();

    // If sponsor, update total donated
    if (sponsorId) {
      const sponsor = await Sponsor.findById(sponsorId);
      if (sponsor) {
        sponsor.totalDonated = (sponsor.totalDonated || 0) + Number(amount);
        await sponsor.save();
      }
    }

    res.status(201).json({
      success: true,
      message: `Thank you! Donation of ₹${amount.toLocaleString()} received successfully.`,
      data: { donation, totalFundsRaised: event.totalFundsRaised }
    });
  } catch (err) {
    next(err);
  }
};

export const getEventDonationTotal = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    const donations = await Donation.find({ eventId: id }).sort({ createdAt: -1 });
    const total = event.totalFundsRaised || donations.reduce((acc, d) => acc + d.amount, 0);

    res.set('Cache-Control', 'no-store');
    res.json({
      success: true,
      data: {
        totalFundsRaised: total,
        donations
      }
    });
  } catch (err) {
    next(err);
  }
};
