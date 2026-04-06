const Tesseract = require('tesseract.js');
const fs = require('fs');
const path = require('path');
const Resume = require('../models/ResumeModel');
const pdfParse = require('pdf-parse');
const { convert } = require('pdf-poppler');

const uploadResume = async (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).json({ message: 'No file uploaded' });

  const filePath = path.join(__dirname, '..', file.path);
  let extractedText = '';

  try {
    const ext = path.extname(file.originalname).toLowerCase();

    if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
      const imageBuffer = fs.readFileSync(filePath);
      const result = await Tesseract.recognize(imageBuffer, 'eng');
      extractedText = result.data.text;
    } else if (ext === '.pdf') {
      const dataBuffer = fs.readFileSync(filePath);
      const pdfData = await pdfParse(dataBuffer);

      if (pdfData.text.trim().length === 0) {
        const imageOutput = path.join(__dirname, `../uploads/${file.filename}.png`);
        await convert(filePath, {
          format: 'png',
          out_dir: 'uploads',
          out_prefix: file.filename,
          page: 1,
        });
        const imageBuffer = fs.readFileSync(imageOutput);
        const result = await Tesseract.recognize(imageBuffer, 'eng');
        extractedText = result.data.text;
      } else {
        extractedText = pdfData.text;
      }
    }

    const resume = new Resume({
      resumeText: extractedText,
      fileName: file.originalname
    });

    await resume.save();

    res.status(200).json({
      message: 'Resume uploaded and text extracted',
      extractedText
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error processing file' });
  } finally {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};

module.exports = {
  uploadResume
};
