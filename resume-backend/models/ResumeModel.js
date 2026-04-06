const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  fileName: String,
  resumeText: String,
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
