const mongoose = require('mongoose');

// Document schema stores content, ownership, and sharing information.
const documentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, default: '' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    sharedWith: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        permission: { type: String, enum: ['read', 'edit'], default: 'read' },
      },
    ],
    sourceType: {
      type: String,
      enum: ['editor', 'txt', 'md', 'docx'],
      default: 'editor',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Document', documentSchema);