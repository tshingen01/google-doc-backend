const Document = require('../models/Document');
const User = require('../models/User');

const createDocument = async (req, res) => {
  try {
    const document = await Document.create({
      title: req.body.title || 'Untitled Document',
      content: '',
      owner: req.user._id,
    });

    res.status(201).json(document);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDocuments = async (req, res) => {
  try {
    const ownedDocuments = await Document.find({
      owner: req.user._id,
    });

    const sharedDocuments = await Document.find({
      'sharedWith.user': req.user._id,
    });

    res.json({
      ownedDocuments,
      sharedDocuments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDocumentById = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        message: 'Document not found',
      });
    }

    const isOwner =
      document.owner.toString() === req.user._id.toString();

    const isShared = document.sharedWith.some(
      share =>
        share.user.toString() === req.user._id.toString()
    );

    if (!isOwner && !isShared) {
      return res.status(403).json({
        message: 'Access denied',
      });
    }

    res.json(document);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateDocument = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        message: 'Document not found',
      });
    }

    const isOwner =
      document.owner.toString() === req.user._id.toString();

    const canEdit = document.sharedWith.some(
      share =>
        share.user.toString() === req.user._id.toString() &&
        share.permission === 'edit'
    );

    if (!isOwner && !canEdit) {
      return res.status(403).json({
        message: 'No edit permission',
      });
    }

    document.title =
      req.body.title ?? document.title;

    document.content =
      req.body.content ?? document.content;

    const updated = await document.save();

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        message: 'Document not found',
      });
    }

    if (
      document.owner.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: 'Only owner can delete',
      });
    }

    await document.deleteOne();

    res.json({
      message: 'Document deleted',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const shareDocument = async (req, res) => {
  try {
    const { email, permission } = req.body;

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        message: 'Document not found',
      });
    }

    if (
      document.owner.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: 'Only owner can share',
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    if (
      user._id.toString() === req.user._id.toString()
    ) {
      return res.status(400).json({
        message: 'Cannot share with yourself',
      });
    }

    const alreadyShared = document.sharedWith.find(
      item =>
        item.user.toString() === user._id.toString()
    );

    if (alreadyShared) {
      return res.status(400).json({
        message: 'Already shared',
      });
    }

    document.sharedWith.push({
      user: user._id,
      permission: permission || 'read',
    });

    await document.save();

    res.json({
      message: 'Document shared successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createDocument,
  getDocuments,
  getDocumentById,
  updateDocument,
  deleteDocument,
  shareDocument,
};