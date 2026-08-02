import Feedback from '../models/Feedback.js';
import Event from '../models/Event.js';

export const submitFeedback = async (req, res, next) => {
  try {
    const { eventId, rating, review } = req.body;
    const volunteerId = req.user.id;

    if (!eventId || !rating) {
      return res.status(400).json({ success: false, message: 'eventId and rating are required' });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    const existing = await Feedback.findOne({ volunteerId, eventId });
    if (existing) return res.status(409).json({ success: false, message: 'You have already submitted feedback for this event' });

    const fb = await Feedback.create({
      volunteerId,
      eventId,
      organizationId: event.organizationId || null,
      rating: Number(rating),
      review: review || ''
    });

    res.status(201).json({ success: true, message: 'Thank you for your feedback!', data: fb });
  } catch (err) {
    next(err);
  }
};

export const getEventRating = async (req, res, next) => {
  try {
    const { id } = req.params;
    const feedbacks = await Feedback.find({ eventId: id });
    if (feedbacks.length === 0) return res.json({ success: true, data: { averageRating: null, totalReviews: 0 } });

    const avg = feedbacks.reduce((acc, f) => acc + f.rating, 0) / feedbacks.length;
    res.json({ success: true, data: { averageRating: Math.round(avg * 10) / 10, totalReviews: feedbacks.length, feedbacks } });
  } catch (err) {
    next(err);
  }
};

export const getOrganizationRating = async (req, res, next) => {
  try {
    const { id } = req.params;
    const feedbacks = await Feedback.find({ organizationId: id });
    if (feedbacks.length === 0) return res.json({ success: true, data: { averageRating: null, totalReviews: 0 } });

    const avg = feedbacks.reduce((acc, f) => acc + f.rating, 0) / feedbacks.length;
    res.json({ success: true, data: { averageRating: Math.round(avg * 10) / 10, totalReviews: feedbacks.length } });
  } catch (err) {
    next(err);
  }
};
