const express = require('express');
const { authenticate, requireRole } = require('../../auth/middleware/authenticate');
const {
  getDashboard,
  getInquiry,
  getSummary,
  listInquiries,
  updateInquiryStatus,
} = require('../controllers/adminController');

const router = express.Router();

router.use(authenticate, requireRole('admin'));
router.get('/', getDashboard);
router.get('/summary', getSummary);
router.get('/inquiries', listInquiries);
router.get('/inquiries/:id', getInquiry);
router.patch('/inquiries/:id', updateInquiryStatus);

module.exports = router;
