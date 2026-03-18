const Favorite = require('../models/Favorite');

exports.toggleFavorite = async (req, res) => {
  try {
    const { noteId } = req.body;

    if (!noteId) {
      return res.status(400).json({ message: 'noteId is required' });
    }

    const existing = await Favorite.findOne({ userId: req.user.id, noteId });

    if (existing) {
      await existing.deleteOne();
      return res.json({ favorited: false });
    }

    await Favorite.create({ userId: req.user.id, noteId });
    return res.json({ favorited: true });
  } catch (error) {
    console.error('Toggle favorite error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getMyFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.user.id }).populate('noteId');
    return res.json(favorites);
  } catch (error) {
    console.error('Get favorites error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

