const AppError = require('../../../common/utils/AppError');
const { normalizeEmail } = require('../../auth/validators/authValidators');

const INQUIRY_STATUSES = Object.freeze(['new', 'in_progress', 'resolved']);

function validateText(value, label, minLength, maxLength) {
  if (typeof value !== 'string') {
    throw new AppError(400, `${label} is required.`);
  }

  const normalized = value.trim();
  if (normalized.length < minLength || normalized.length > maxLength) {
    throw new AppError(400, `${label} must be between ${minLength} and ${maxLength} characters.`);
  }

  return normalized;
}

function validateInquiryInput(body = {}) {
  return {
    name: validateText(body.name, 'Name', 1, 100),
    email: normalizeEmail(body.email),
    phone: validateText(body.phone, 'Phone', 3, 40),
    subject: validateText(body.subject, 'Subject', 1, 160),
    message: validateText(body.message, 'Message', 1, 5000),
  };
}

function validateInquiryStatus(status) {
  if (!INQUIRY_STATUSES.includes(status)) {
    throw new AppError(400, `Status must be one of: ${INQUIRY_STATUSES.join(', ')}.`);
  }

  return status;
}

function parsePositiveInteger(value, fallback, label, maximum) {
  if (value === undefined) {
    return fallback;
  }

  const number = Number(value);
  if (!Number.isInteger(number) || number < 1 || number > maximum) {
    throw new AppError(400, `${label} must be an integer between 1 and ${maximum}.`);
  }

  return number;
}

function validateInquiryQuery(query = {}) {
  const status = query.status === undefined ? undefined : validateInquiryStatus(query.status);
  return {
    status,
    page: parsePositiveInteger(query.page, 1, 'Page', 10000),
    limit: parsePositiveInteger(query.limit, 10, 'Limit', 100),
  };
}

module.exports = {
  INQUIRY_STATUSES,
  validateInquiryInput,
  validateInquiryQuery,
  validateInquiryStatus,
};
