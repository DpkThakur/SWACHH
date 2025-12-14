// User Model for MongoDB
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  // Unique username is required per project specs
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  // We can add a role based on the project requirements (Citizen, Collector, NGO, Municipality)
  role: {
    type: String,
    enum: ['Citizen', 'Collector', 'Recycler', 'Municipality'],
    default: 'Citizen',
  },
  // Placeholder for future use like geolocation, points/rewards, etc.
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('User', UserSchema);
