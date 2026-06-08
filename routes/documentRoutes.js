const express = require('express');
const router = express.Router();

const {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
  shareDocument,
} = require('../controllers/documentController');

const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
  .get(getDocuments)
  .post(createDocument);

router.route('/:id')
  .get(getDocumentById)
  .put(updateDocument)
  .delete(deleteDocument);

router.post('/:id/share', shareDocument);

module.exports = router;