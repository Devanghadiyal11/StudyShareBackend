const path = require('path');
const Note = require('../models/Note');

exports.uploadNote = async (req, res) => {
  try {
    const { title, description, subject, semester, collegeName } = req.body;

    if (!title || !subject || !req.file) {
      return res
        .status(400)
        .json({ message: 'Title, subject and a valid file are required' });
    }

    const fileUrl = `/uploads/${path.basename(req.file.path)}`;

    const note = await Note.create({
      title,
      description,
      subject,
      semester,
      collegeName,
      fileUrl,
      uploadedBy: req.user.id,
    });

    // Add points to the user for uploading
    await require('../models/User').findByIdAndUpdate(req.user.id, {
      $inc: { points: 10 },
    });

    return res.status(201).json(note);
  } catch (error) {
    console.error('Upload note error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getNotes = async (req, res) => {
  try {
    const { search, subject, semester, page = 1, limit = 10 } = req.query;

    const query = {};

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    if (subject) {
      query.subject = subject;
    }
    if (semester) {
      query.semester = semester;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [notes, total] = await Promise.all([
      Note.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .populate('uploadedBy', 'name email'),
      Note.countDocuments(query),
    ]);

    return res.json({
      data: notes,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    console.error('Get notes error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id).populate('uploadedBy', 'name email');

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    return res.json(note);
  } catch (error) {
    console.error('Get note by id error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.incrementDownload = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloads: 1 } },
      { new: true }
    );

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    return res.json({ downloads: note.downloads });
  } catch (error) {
    console.error('Increment download error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

