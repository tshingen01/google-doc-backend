require('dotenv').config();

const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const authRoutes = require('./routes/authRoutes');
const documentRoutes = require('./routes/documentRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

const { errorHandler } = require('./middleware/errorMiddleware');

// Connect to MongoDB before starting the Express app.
connectDB();

const app = express();

// Middleware for CORS and JSON body parsing.
app.use(cors());
app.use(express.json());

// Health check route.
app.get('/', (req, res) => {
  res.json({
    message: 'API Running',
  });
});

// Route registration.
app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/upload', uploadRoutes);

// Global error handling middleware.
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Start server.
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});