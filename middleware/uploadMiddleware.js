const multer = require('multer');
const path = require('path');

// Configure temporary disk storage for uploaded files.
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const allowedExtensions = ['.txt', '.md', '.docx'];

// Only accept supported text and document mime types.
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedExtensions.includes(ext)) cb(null, true);
  else cb(new Error('Supported file types: .txt, .md, .docx'));
};

module.exports = multer({ storage, fileFilter });