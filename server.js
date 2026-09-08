const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const appointmentRoutes = require('./routes/appointmentRoutes');
const authenticateToken = require('./middleware/authMiddleware');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Public routes
app.use('/appointments', appointmentRoutes);

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const { upload } = require('./S3Setup');
const User = require('./models/User');

const medicationRoutes = require('./routes/medicationRoutes');
const profileRoutes = require('./routes/profileRoutes');
const medicalHistoryRoutes = require('./routes/medicalHistoryRoutes');
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');

// Authentication endpoints remain public so users can register/login.
app.use('/', authRoutes);

// Protected application routes require: Authorization: Bearer <JWT>
app.use('/medications', authenticateToken, medicationRoutes);
app.use('/profile', authenticateToken, profileRoutes);
app.use('/medhistory', authenticateToken, medicalHistoryRoutes);
app.use('/posts', authenticateToken, postRoutes);

app.listen(5100, () => console.log('✅ Server running on port 5100'));
