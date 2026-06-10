const fs = require('fs/promises');
const path = require('path');

const { marked } = require('marked');
const mammoth = require('mammoth');

const Document = require('../models/Document');

// Import a supported file and create a new document from its contents.
const importDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: 'No file uploaded',
      });
    }

    const extension = path
      .extname(req.file.originalname)
      .toLowerCase();

    let content = '';

    switch (extension) {
      case '.txt': {
        const text = await fs.readFile(req.file.path, 'utf8');
        content = `<p>${text.replace(/\n/g, '<br/>')}</p>`;
        break;
      }

      case '.md': {
        const markdown = await fs.readFile(req.file.path, 'utf8');
        content = marked(markdown);
        break;
      }

      case '.docx': {
        const result = await mammoth.convertToHtml({
          path: req.file.path,
        });
        content = result.value;
        break;
      }

      default:
        return res.status(400).json({
          message: 'Unsupported file type',
        });
    }

    const sourceTypeMap = {
      '.txt': 'txt',
      '.md': 'md',
      '.docx': 'docx',
    };

    const document = await Document.create({
      title: path.parse(req.file.originalname).name,
      content,
      owner: req.user._id,
      sourceType: sourceTypeMap[extension] || 'editor',
    });

    // Remove the temporary upload file after conversion.
    await fs.unlink(req.file.path);

    res.status(201).json(document);
  } catch (error) {
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  importDocument,
};