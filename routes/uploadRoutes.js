const express = require('express');
const router = express.Router();

const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');
const { importDocument } = require('../controllers/uploadController');

const handleUpload = (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }
    next();
  });
};

// Upload/import a supported file and create a new document.
router.post('/import', protect, handleUpload, importDocument);

module.exports = router;
