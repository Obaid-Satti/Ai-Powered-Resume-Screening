const mongoose = require('mongoose');

const ResumeResultSchema = new mongoose.Schema({
  filename: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ResumeResult', ResumeResultSchema);
