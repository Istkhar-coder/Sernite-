const express = require('express');
const { authenticate, requireRole } = require('../../auth/middleware/authenticate');
const { getDashboard } = require('../controllers/userController');

const router = express.Router();

router.get('/', authenticate, requireRole('user'), getDashboard);

module.exports = router;
