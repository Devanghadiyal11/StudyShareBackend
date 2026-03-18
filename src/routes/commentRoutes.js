const express = require('express');
const auth = require('../middleware/authMiddleware');
const {
  addComment,
  getCommentsByNote,
} = require('../controllers/commentController');

const router = express.Router();

router.get('/:noteId', getCommentsByNote);
router.post('/', auth, addComment);

module.exports = router;

