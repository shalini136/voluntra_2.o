import Message from '../models/Message.js';
import Event from '../models/Event.js';

export const getMessages = async (req, res, next) => {
  try {
    const { id } = req.params; // eventId
    const messages = await Message.find({ eventId: id }).sort({ createdAt: 1 });
    res.json({ success: true, data: messages });
  } catch (err) {
    next(err);
  }
};

export const postMessage = async (req, res, next) => {
  try {
    const { id } = req.params; // eventId
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: 'Message text cannot be empty' });
    }

    const newMessage = new Message({
      eventId: id,
      senderId: req.user.id,
      senderName: req.user.name || 'User',
      senderRole: req.user.role,
      text: text.trim(),
      systemEvent: 'none'
    });

    await newMessage.save();

    res.status(201).json({ success: true, data: newMessage });
  } catch (err) {
    next(err);
  }
};
