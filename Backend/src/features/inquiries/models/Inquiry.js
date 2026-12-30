const mongoose = require('mongoose');
const { INQUIRY_STATUSES } = require('../validators/inquiryValidators');

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 40,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    status: {
      type: String,
      enum: INQUIRY_STATUSES,
      default: 'new',
      required: true,
    },
  },
  { timestamps: true, collection: 'inquiries' },
);

module.exports = mongoose.model('Inquiry', inquirySchema);
