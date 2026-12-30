const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { createInquiry } = require('../controllers/inquiryController');

const router = express.Router();
const submissionRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res) => res.status(429).json({ message: 'Too many inquiry submissions. Try again later.' }),
});

router.post('/', submissionRateLimit, createInquiry);

module.exports = router;
