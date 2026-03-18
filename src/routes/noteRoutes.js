const express = require('express');
const auth = require('../middleware/authMiddleware');
const upload = require('../utils/fileUpload');
const {
  uploadNote,
  getNotes,
  getNoteById,
  incrementDownload,
} = require('../controllers/noteController');

const router = express.Router();

router.get('/', getNotes);
router.get('/:id', getNoteById);
router.post('/upload', auth, upload.single('file'), uploadNote);
router.post('/:id/download', incrementDownload);

module.exports = router;

