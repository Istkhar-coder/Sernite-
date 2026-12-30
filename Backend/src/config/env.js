require('dotenv').config();

const isProduction = process.env.NODE_ENV === 'production';
const jwtSecret = process.env.JWT_SECRET;
const clientOrigins = (process.env.CLIENT_ORIGIN || (isProduction ? '' : 'http://localhost:5173'))
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI must be configured.');
}

if (!jwtSecret || jwtSecret.length < 32) {
  throw new Error('JWT_SECRET must be set to a random value of at least 32 characters.');
}

if (clientOrigins.length === 0) {
  throw new Error('CLIENT_ORIGIN must contain at least one allowed frontend origin.');
}

module.exports = {
  clientOrigins,
  cookieName: 'sernite_session',
  isProduction,
  jwtSecret,
  port: Number(process.env.PORT) || 5000,
  sessionDurationMs: 8 * 60 * 60 * 1000,
};
