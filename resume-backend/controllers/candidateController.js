import Candidate from '../models/Candidate.js';

export const storeMultiple = async (req, res) => {
  try {
    const { userId, scores, categories, names, top_skills } = req.body;

    if (!userId) return res.status(400).json({ error: 'userId is required' });

    const scoreArray = Array.isArray(scores) ? scores : [scores];
    const categoryArray = Array.isArray(categories) ? categories : [categories];
    const nameArray = Array.isArray(names) ? names : [names];
    const skillsArray = Array.isArray(top_skills) ? top_skills : [top_skills];

    if (
      scoreArray.length !== req.files.length ||
      categoryArray.length !== req.files.length ||
      nameArray.length !== req.files.length ||
      skillsArray.length !== req.files.length
    ) {
      return res.status(400).json({ error: 'Mismatch between scores, categories, names, skills, or files length' });
    }

    const candidates = await Promise.all(
      scoreArray.map((score, i) => {
        const fileData = req.files[i];
        let skills = skillsArray[i];
        if (typeof skills === 'string') {
          skills = skills.split(',').map(s => s.trim());
        }

        return Candidate.create({
          userId: parseInt(userId, 10),
          score: parseFloat(score),
          category: categoryArray[i],
          name: nameArray[i],
          top_skills: skills,
          file: fileData ? {
            data: fileData.buffer,
            contentType: fileData.mimetype,
            filename: fileData.originalname
          } : undefined
        });
      })
    );

    res.status(201).json({ message: 'Candidates saved successfully', candidates });
  } catch (err) {
    console.error('Error storing candidates:', err);
    res.status(500).json({ error: 'Failed to store candidates', details: err.message });
  }
};

export const getAllCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find().select('-file.data');
    res.json({ candidates });
  } catch (err) {
    console.error('Error fetching candidates:', err);
    res.status(500).json({ error: 'Failed to fetch candidates' });
  }
};

export const getCandidateFile = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate?.file?.data) return res.status(404).send("File not found");

    res.set({
      "Content-Type": candidate.file.contentType,
      "Content-Disposition": `inline; filename="${candidate.file.filename}"`
    });
    res.send(candidate.file.data);
  } catch (error) {
    console.error("Error fetching file:", error);
    res.status(500).send("Server error");
  }
};

export const getResumeCount = async (req, res) => {
  try {
    const { userId } = req.params;
    const count = await Candidate.countDocuments({ userId: parseInt(userId, 10) });
    res.json({ userId: parseInt(userId, 10), resumeCount: count });
  } catch (error) {
    console.error('Error fetching resume count:', error);
    res.status(500).json({ error: 'Failed to fetch resume count' });
  }
};
