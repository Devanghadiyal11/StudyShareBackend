const Comment = require('../models/Comment');

exports.addComment = async (req, res) => {
  try {
    const { noteId, comment } = req.body;

    if (!noteId || !comment) {
      return res.status(400).json({ message: 'noteId and comment are required' });
    }

    const newComment = await Comment.create({
      noteId,
      userId: req.user.id,
      comment,
    });

    // Add points to the user for participating in Q&A
    await require('../models/User').findByIdAndUpdate(req.user.id, {
      $inc: { points: 2 },
    });

    return res.status(201).json(newComment);
  } catch (error) {
    console.error('Add comment error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getCommentsByNote = async (req, res) => {
  try {
    const comments = await Comment.find({ noteId: req.params.noteId })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email');

    return res.json(comments);
  } catch (error) {
    console.error('Get comments error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

