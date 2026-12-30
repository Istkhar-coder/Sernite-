const jwt = require('jsonwebtoken');
const AppError = require('../../../common/utils/AppError');
const { cookieName, jwtSecret } = require('../../../config/env');
const { clearSession, getAccountForSession } = require('../services/authService');

async function authenticate(req, res, next) {
  const token = req.cookies[cookieName];
  if (!token) {
    return next(new AppError(401, 'Sign in to continue.'));
  }

  let claims;
  try {
    claims = jwt.verify(token, jwtSecret, {
      algorithms: ['HS256'],
      audience: 'sernite-client',
      issuer: 'sernite-api',
    });
  } catch {
    clearSession(res);
    return next(new AppError(401, 'Your session has expired. Sign in again.'));
  }

  const user = await getAccountForSession(claims.sub, claims.role);
  if (!user) {
    clearSession(res);
    return next(new AppError(401, 'Your session is no longer valid. Sign in again.'));
  }

  req.auth = user;
  return next();
}

function requireRole(role) {
  return function enforceRole(req, res, next) {
    if (!req.auth) {
      return next(new AppError(401, 'Sign in to continue.'));
    }

    if (req.auth.role !== role) {
      return next(new AppError(403, 'You do not have permission to access this resource.'));
    }

    return next();
  };
}

module.exports = { authenticate, requireRole };
