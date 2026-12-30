const assert = require('node:assert/strict');
const test = require('node:test');
const {
  normalizeEmail,
  validateName,
  validatePassword,
  validateRegistration,
} = require('../src/features/auth/validators/authValidators');

test('normalizes valid emails before persistence', () => {
  assert.equal(normalizeEmail('  Example@Sernite.com '), 'example@sernite.com');
});

test('rejects passwords that bcrypt would truncate', () => {
  assert.throws(() => validatePassword('a'.repeat(73)), /72 UTF-8 bytes/);
  assert.throws(() => validatePassword('é'.repeat(37)), /72 UTF-8 bytes/);
});

test('requires a valid name for user registration', () => {
  assert.equal(validateName('  Sernite User '), 'Sernite User');
  assert.throws(() => validateName('  '), /between 1 and 100 characters/);
});

test('registration data contains no caller-supplied role', () => {
  const user = validateRegistration({
    name: 'Sernite User',
    email: 'user@sernite.com',
    password: 'secure-password',
    role: 'admin',
  });

  assert.deepEqual(user, {
    name: 'Sernite User',
    email: 'user@sernite.com',
    password: 'secure-password',
  });
});
