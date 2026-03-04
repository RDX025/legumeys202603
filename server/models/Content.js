const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['ecology', 'medicine', 'activity'], required: true },
  content: { type: String, required: true },
  images: [String],
  videos: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Content', contentSchema);