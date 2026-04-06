import mongoose from 'mongoose';

const candidateSchema = new mongoose.Schema({
  userId: { type: Number, required: true },
  name: { type: String, default: "Unknown" },
  top_skills: { type: [String], default: [] }, // Array of skills
  score: Number,
  category: String,
  file: {
    data: Buffer,
    contentType: String,
    filename: String
  },
  uploadedAt: { type: Date, default: Date.now },
});

const Candidate = mongoose.model('Candidate', candidateSchema);
export default Candidate;
