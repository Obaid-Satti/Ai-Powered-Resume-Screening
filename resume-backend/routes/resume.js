const express = require('express');
const router = express.Router();
const { storeMultipleResults, getAllResults } = require('../controllers/resumeResultController');

router.post('/store-multiple', storeMultipleResults);

router.get('/all', getAllResults);

module.exports = router;
