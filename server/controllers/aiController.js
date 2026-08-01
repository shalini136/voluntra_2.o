import { aiService } from '../services/aiService.js';
import Sponsor from '../models/Sponsor.js';

export const parseBrochure = async (req, res, next) => {
  try {
    const { brochureText } = req.body;
    if (!brochureText) return res.status(400).json({ success: false, message: 'Brochure text is required' });

    const extracted = await aiService.parseBrochure(brochureText);
    res.json({ success: true, data: extracted });
  } catch (err) {
    next(err);
  }
};

export const draftEvent = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ success: false, message: 'Prompt is required' });

    const drafted = await aiService.draftEvent(prompt);
    res.json({ success: true, data: drafted });
  } catch (err) {
    next(err);
  }
};

export const suggestSponsors = async (req, res, next) => {
  try {
    const { category, title } = req.body;
    const sponsors = await Sponsor.find().select('-password');
    const suggestions = await aiService.suggestSponsors(category || 'Community', title || 'Volunteer Event', sponsors);
    res.json({ success: true, data: suggestions });
  } catch (err) {
    next(err);
  }
};
