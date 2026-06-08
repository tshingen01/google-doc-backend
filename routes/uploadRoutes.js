const express = require('express');
const router = express.Router();

const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');
const { importDocument } = require('../controllers/uploadController');

router.post(
  '/import',
  protect,
  upload.single('file'),
  importDocument
);

module.exports = router;