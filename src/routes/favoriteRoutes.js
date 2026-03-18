const express = require('express');
const auth = require('../middleware/authMiddleware');
const {
  toggleFavorite,
  getMyFavorites,
} = require('../controllers/favoriteController');

const router = express.Router();

router.get('/me', auth, getMyFavorites);
router.post('/', auth, toggleFavorite);

module.exports = router;

