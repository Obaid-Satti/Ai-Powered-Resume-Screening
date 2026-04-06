const ResumeResult = require('../models/ResumeResult');

const storeMultipleResults = async (req, res) => {
  const results = req.body;

  if (!Array.isArray(results) || results.length === 0) {
    return res.status(400).json({ error: 'Invalid or empty data' });
  }

  try {
    const inserted = await ResumeResult.insertMany(results);
    res.status(201).json({
      message: 'Resume results stored successfully',
      data: inserted
    });
  } catch (err) {
    console.error('❌ Error inserting resume results:', err);
    res.status(500).json({ error: 'Failed to store resume results' });
  }
};

const getAllResults = async (req, res) => {
  try {
    const results = await ResumeResult.find().sort({ uploadedAt: -1 });
    res.json(results);
  } catch (err) {
    console.error('❌ Error fetching resume results:', err);
    res.status(500).json({ error: 'Failed to fetch resume results' });
  }
};

module.exports = {
  storeMultipleResults,
  getAllResults
};
