require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json()); // for parsing JSON

// Routes placeholder

const authRoutes = require('./routes/authRoutes');
const documentRoutes = require('./routes/documentRoutes');

app.get('/', (req, res) => {
  res.send('MERN Docs Backend Running');
});
app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));