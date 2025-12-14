// models/Pickup.js

const mongoose = require('mongoose');

const pickupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  wasteType: { type: String, required: true },
  weight: { type: Number, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'collected', 'cancelled'], 
    default: 'pending' 
  }, 
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Pickup', pickupSchema);