const express = require('express');
const router = express.Router();

const {
  createDocument,
  getDocuments,
  getDocumentById,
  updateDocument,
  deleteDocument,
  shareDocument,
} = require('../controllers/documentController');

const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', createDocument);

router.get('/', getDocuments);

router.get('/:id', getDocumentById);

router.put('/:id', updateDocument);

router.delete('/:id', deleteDocument);

router.post('/:id/share', shareDocument);

module.exports = router;