const Inquiry = require('../models/Inquiry');
const { validateInquiryInput } = require('../validators/inquiryValidators');

async function createInquiry(req, res) {
  const inquiry = await Inquiry.create(validateInquiryInput(req.body || {}));
  return res.status(201).json({ inquiry });
}

module.exports = { createInquiry };
