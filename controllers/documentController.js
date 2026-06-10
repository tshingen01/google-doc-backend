const Document = require('../models/Document');
const User = require('../models/User');

// Fetch documents owned by the current user and documents shared with them.
const getDocuments = async (req, res) => {
  const ownedDocuments = await Document.find({ owner: req.user._id });
  const sharedDocuments = await Document.find({
    'sharedWith.user': req.user._id,
  });

  res.json({ ownedDocuments, sharedDocuments });
};

// Return a single document if the requesting user owns it or has been shared access.
const getDocumentById = async (req, res) => {
  const doc = await Document.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Document not found' });

  // Check view permissions.
  if (
    !doc.owner.equals(req.user._id) &&
    !doc.sharedWith.some((s) => s.user.equals(req.user._id))
  )
    return res.status(403).json({ message: 'Access denied' });

  res.json(doc);
};

// Create a new document owned by the authenticated user.
const createDocument = async (req, res) => {
  const doc = await Document.create({
    title: req.body.title || 'Untitled Document',
    owner: req.user._id,
    content: req.body.content ?? '',
    sourceType: 'editor',
  });
  res.status(201).json(doc);
};

// Update a document when the user owns it or has edit permission.
const updateDocument = async (req, res) => {
  const doc = await Document.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Document not found' });

  if (
    !doc.owner.equals(req.user._id) &&
    !doc.sharedWith.some((s) => s.user.equals(req.user._id) && s.permission === 'edit')
  )
    return res.status(403).json({ message: 'Access denied' });

  if (req.body.title !== undefined) doc.title = req.body.title;
  if (req.body.content !== undefined) doc.content = req.body.content;
  await doc.save();

  res.json(doc);
};

// Delete a document only if the authenticated user is the owner.
const deleteDocument = async (req, res) => {
  const doc = await Document.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Document not found' });

  if (!doc.owner.equals(req.user._id))
    return res.status(403).json({ message: 'Access denied' });

  await Document.findByIdAndDelete(req.params.id);
  res.json({ message: 'Document deleted' });
};

// Share a document with another user by email, assigning read or edit permission.
const shareDocument = async (req, res) => {
  const { email, permission = 'read' } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  if (!['read', 'edit'].includes(permission)) {
    return res.status(400).json({ message: 'Permission must be read or edit' });
  }

  const doc = await Document.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Document not found' });

  if (!doc.owner.equals(req.user._id))
    return res.status(403).json({ message: 'Only owner can share' });

  const userToShare = await User.findOne({ email });
  if (!userToShare) return res.status(404).json({ message: 'User not found' });

  if (userToShare._id.equals(req.user._id)) {
    return res.status(400).json({ message: 'Cannot share a document with yourself' });
  }

  const existing = doc.sharedWith.find((s) => s.user.equals(userToShare._id));
  if (existing) existing.permission = permission;
  else doc.sharedWith.push({ user: userToShare._id, permission });

  await doc.save();
  res.json({ message: 'Document shared', document: doc });
};

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
  shareDocument,
};