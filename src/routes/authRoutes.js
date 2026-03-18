const express = require('express');
const {
  register,
  login,
  getUserProfile,
  updateProfile,
  updateProfilePicture,
  removeProfilePicture,
  getLeaderboard,
} = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');
const upload = require('../utils/fileUpload');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', auth, getUserProfile);
router.get('/leaderboard', getLeaderboard);
router.put('/profile', auth, updateProfile);
router.post('/profile-picture', auth, upload.single('image'), updateProfilePicture);
router.delete('/profile-picture', auth, removeProfilePicture);

module.exports = router;

