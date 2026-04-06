import express from 'express';
import multer from 'multer';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { 
  storeMultiple, 
  getAllCandidates, 
  getCandidateFile, 
  getResumeCount 
} from '../controllers/candidateController.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/store-multiple', authMiddleware, upload.array('resumes'), storeMultiple);

router.get('/all', authMiddleware, getAllCandidates);

router.get("/file/:id", authMiddleware, getCandidateFile);

router.get('/count/:userId', authMiddleware, getResumeCount);

export default router;
