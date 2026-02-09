const express = require('express');
const router = express.Router();
const { getStats, getChartData } = require('../controllers/statsController');

router.get('/', getStats);
router.get('/chart-data', getChartData);

module.exports = router;