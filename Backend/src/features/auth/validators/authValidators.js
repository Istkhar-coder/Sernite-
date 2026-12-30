const AppError = require('../../../common/utils/AppError');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BCRYPT_MAX_PASSWORD_BYTES = 72;

function normalizeEmail(email) {
  if (typeof email !== 'string') {
    throw new AppError(400, 'Enter a valid email address.');
  }

  const normalized = email.trim().toLowerCase();
  if (normalized.length > 254 || !EMAIL_PATTERN.test(normalized)) {
    throw new AppError(400, 'Enter a valid email address.');
  }

  return normalized;
}

function validatePassword(password) {
  if (
    typeof password !== 'string'
    || password.length < 8
    || Buffer.byteLength(password, 'utf8') > BCRYPT_MAX_PASSWORD_BYTES
  ) {
    throw new AppError(400, 'Password must be at least 8 characters and no more than 72 UTF-8 bytes.');
  }

  return password;
}

function validateName(name) {
  if (typeof name !== 'string') {
    throw new AppError(400, 'Enter your name.');
  }

  const normalized = name.trim();
  if (normalized.length < 1 || normalized.length > 100) {
    throw new AppError(400, 'Name must be between 1 and 100 characters.');
  }

  return normalized;
}

function validateRegistration(body = {}) {
  return {
    name: validateName(body.name),
    email: normalizeEmail(body.email),
    password: validatePassword(body.password),
  };
}

function validateLogin(body = {}) {
  return {
    email: normalizeEmail(body.email),
    password: validatePassword(body.password),
  };
}

module.exports = {
  normalizeEmail,
  validateLogin,
  validateName,
  validatePassword,
  validateRegistration,
};
