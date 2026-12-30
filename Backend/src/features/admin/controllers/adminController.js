const mongoose = require('mongoose');
const AppError = require('../../../common/utils/AppError');
const Inquiry = require('../../inquiries/models/Inquiry');
const {
  validateInquiryQuery,
  validateInquiryStatus,
} = require('../../inquiries/validators/inquiryValidators');
const User = require('../../user/models/User');

function getDashboard(req, res) {
  return res.json({ user: req.auth });
}

async function getSummary(req, res) {
  const [totalInquiries, newInquiries, inProgressInquiries, resolvedInquiries, activeUsers, recentInquiries] = await Promise.all([
    Inquiry.countDocuments(),
    Inquiry.countDocuments({ status: 'new' }),
    Inquiry.countDocuments({ status: 'in_progress' }),
    Inquiry.countDocuments({ status: 'resolved' }),
    User.countDocuments({ isActive: true }),
    Inquiry.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email subject status createdAt')
      .lean(),
  ]);

  return res.json({
    stats: { totalInquiries, newInquiries, inProgressInquiries, resolvedInquiries, activeUsers },
    recentInquiries,
  });
}

async function listInquiries(req, res) {
  const { status, page, limit } = validateInquiryQuery(req.query);
  const filter = status ? { status } : {};
  const [total, inquiries] = await Promise.all([
    Inquiry.countDocuments(filter),
    Inquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select('name email phone subject status createdAt updatedAt')
      .lean(),
  ]);

  return res.json({
    inquiries,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

async function getInquiry(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError(404, 'Inquiry not found.');
  }

  const inquiry = await Inquiry.findById(req.params.id)
    .select('name email phone subject message status createdAt updatedAt')
    .lean();
  if (!inquiry) {
    throw new AppError(404, 'Inquiry not found.');
  }

  return res.json({ inquiry });
}

async function updateInquiryStatus(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError(404, 'Inquiry not found.');
  }

  const status = validateInquiryStatus(req.body?.status);
  const inquiry = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true },
  )
    .select('name email phone subject message status createdAt updatedAt')
    .lean();
  if (!inquiry) {
    throw new AppError(404, 'Inquiry not found.');
  }

  return res.json({ inquiry });
}

module.exports = { getDashboard, getInquiry, getSummary, listInquiries, updateInquiryStatus };
