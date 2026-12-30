const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { authenticate } = require('../middleware/authenticate');
const {
  currentSession,
  loginAdmin,
  loginUser,
  logout,
  register,
} = require('../controllers/authController');

const router = express.Router();
const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res) => res.status(429).json({ message: 'Too many authentication attempts. Try again later.' }),
});

router.post('/register', loginRateLimit, register);
router.post('/login', loginRateLimit, loginUser);
router.post('/admin/login', loginRateLimit, loginAdmin);
router.post('/logout', logout);
router.get('/me', authenticate, currentSession);

module.exports = router;
