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
const { validateObjectId } = require('../middleware/validateObjectId');

// All document routes require authentication.
router.use(protect);

router.route('/')
  .get(getDocuments)
  .post(createDocument);

router.post('/:id/share', validateObjectId, shareDocument);

router.route('/:id')
  .get(validateObjectId, getDocumentById)
  .put(validateObjectId, updateDocument)
  .delete(validateObjectId, deleteDocument);

module.exports = router;
