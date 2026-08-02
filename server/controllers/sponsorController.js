import SponsorshipRequest from '../models/SponsorshipRequest.js';
import Event from '../models/Event.js';
import Sponsor from '../models/Sponsor.js';

export const getSponsorshipRequests = async (req, res, next) => {
  try {
    const sponsorId = req.user.id;
    const requests = await SponsorshipRequest.find({ sponsorId })
      .populate('eventId')
      .populate('organizerId', 'name organizationName email phone')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: requests });
  } catch (err) {
    next(err);
  }
};

export const respondToSponsorshipRequest = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { action } = req.body; // 'accept' or 'decline'
    const request = await SponsorshipRequest.findById(id).populate('eventId');

    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });

    request.status = action === 'accept' ? 'accepted' : 'declined';
    await request.save();

    res.json({
      success: true,
      message: action === 'accept' ? 'Sponsorship request accepted! You can now proceed to donate.' : 'Sponsorship request declined.',
      data: { request, donateUrl: `/donate/${request.eventId._id}` }
    });
  } catch (err) {
    next(err);
  }
};

export const getSponsoredEvents = async (req, res, next) => {
  try {
    const sponsorId = req.user.id;
    const accepted = await SponsorshipRequest.find({ sponsorId, status: 'accepted' })
      .populate('eventId')
      .sort({ createdAt: -1 });

    const events = accepted
      .filter(r => r.eventId)
      .map(r => ({
        requestId: r._id,
        requestedAmount: r.requestedAmount,
        event: r.eventId
      }));

    res.json({ success: true, data: events });
  } catch (err) {
    next(err);
  }
};
