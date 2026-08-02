import Feed from '../models/Feed.js';

export const getFeed = async (req, res, next) => {
  try {
    const feed = await Feed.find().sort({ createdAt: -1 });
    res.json({ success: true, data: feed });
  } catch (err) {
    next(err);
  }
};

export const likeFeedPost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = await Feed.findById(id);
    if (!post) return res.status(404).json({ success: false, message: 'Feed post not found' });
    
    post.likes += 1;
    await post.save();
    
    res.json({ success: true, message: 'Post liked', data: post });
  } catch (err) {
    next(err);
  }
};
