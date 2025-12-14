// Main Server Entry Point
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./src/db/db');
const authRoutes = require('./src/routes/index');
const pickupRoutes = require('./src/routes/pickupRoutes'); // <-- New route
const authMiddleware = require('./src/middleware/auth');

// Load environment variables
dotenv.config();

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: 'http://localhost:5173', // Your frontend URL
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  })
);

// Basic Route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Auth Routes
app.use('/api/auth', authRoutes);

// Pickup Routes
app.use('/api/pickups', pickupRoutes);

// Protected Example Route
app.get('/api/dashboard', authMiddleware, (req, res) => {
  res.json({
    message: `Welcome to the Dashboard, User ID: ${req.user.id}`,
    user: req.user,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
