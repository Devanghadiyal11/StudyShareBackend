const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hashedPassword });
    const token = generateToken(user._id);

    return res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email },
      token,
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    return res.json({
      user: { id: user._id, name: user.name, email: user.email },
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get user stats (e.g., number of notes uploaded)
    const notesCount = await require('../models/Note').countDocuments({
      uploadedBy: req.user.id,
    });

    // Get favorites count
    const favoritesCount = await require('../models/Favorite').countDocuments({
      userId: req.user.id,
    });

    return res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      profilePicture: user.profilePicture,
      college: user.college,
      branch: user.branch,
      semester: user.semester,
      points: user.points || 0,
      stats: {
        uploads: notesCount,
        favorites: favoritesCount,
        downloads: 0, // Placeholder if you don't track total downloads per user yet
        credits: 0, // Placeholder for credits system
      },
    });
  } catch (error) {
    console.error('Get profile error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, college, branch, semester } = req.body;

    const updates = {};
    if (name) updates.name = name;
    if (college) updates.college = college;
    if (branch) updates.branch = branch;
    if (semester) updates.semester = semester;

    const user = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
    }).select('-password');

    return res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        college: user.college,
        branch: user.branch,
        semester: user.semester,
        profilePicture: user.profilePicture,
      },
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.updateProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const path = require('path');
    const profilePictureUrl = `/uploads/${path.basename(req.file.path)}`;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { profilePicture: profilePictureUrl },
      { new: true }
    ).select('-password');

    return res.json({
      message: 'Profile picture updated',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profilePicture: user.profilePicture,
      },
    });
  } catch (error) {
    console.error('Update profile picture error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const topUsers = await User.find()
      .select('name points profilePicture college')
      .sort({ points: -1 })
      .limit(5);

    return res.json(topUsers);
  } catch (error) {
    console.error('Leaderboard error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.removeProfilePicture = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user.id, { $unset: { profilePicture: '' } });
    return res.json({ message: 'Profile picture removed' });
  } catch (error) {
    console.error('Remove profile picture error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

