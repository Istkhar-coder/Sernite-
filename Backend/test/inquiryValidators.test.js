const assert = require('node:assert/strict');
const test = require('node:test');
const {
  validateInquiryInput,
  validateInquiryQuery,
  validateInquiryStatus,
} = require('../src/features/inquiries/validators/inquiryValidators');

test('valid inquiry details are trimmed and emails normalized', () => {
  assert.deepEqual(validateInquiryInput({
    name: '  Sernite Client ',
    email: ' CLIENT@SERNITE.COM ',
    phone: ' +1 555 010 1000 ',
    subject: ' Web project ',
    message: ' We need a new website. ',
  }), {
    name: 'Sernite Client',
    email: 'client@sernite.com',
    phone: '+1 555 010 1000',
    subject: 'Web project',
    message: 'We need a new website.',
  });
});

test('inquiry details reject missing or oversized fields', () => {
  assert.throws(() => validateInquiryInput({}), /Name is required/);
  assert.throws(() => validateInquiryInput({
    name: 'Client',
    email: 'client@sernite.com',
    phone: '123',
    subject: 'Website',
    message: 'x'.repeat(5001),
  }), /Message must be between/);
});

test('inquiry status and pagination accept only supported values', () => {
  assert.equal(validateInquiryStatus('in_progress'), 'in_progress');
  assert.throws(() => validateInquiryStatus('deleted'), /Status must be one of/);
  assert.deepEqual(validateInquiryQuery({ page: '2', limit: '25', status: 'new' }), {
    status: 'new',
    page: 2,
    limit: 25,
  });
  assert.throws(() => validateInquiryQuery({ limit: '101' }), /Limit must be an integer/);
});
