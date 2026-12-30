const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { randomBytes } = require('node:crypto');
const AppError = require('../../../common/utils/AppError');
const { cookieName, isProduction, jwtSecret, sessionDurationMs } = require('../../../config/env');
const Admin = require('../../admin/models/Admin');
const User = require('../../user/models/User');
const { validateLogin, validateRegistration } = require('../validators/authValidators');

const PASSWORD_HASH_ROUNDS = 12;
const DUMMY_PASSWORD_HASH = bcrypt.hashSync(randomBytes(32).toString('hex'), PASSWORD_HASH_ROUNDS);
const SESSION_OPTIONS = {
  httpOnly: true,
  maxAge: sessionDurationMs,
  path: '/',
  sameSite: isProduction ? 'none' : 'lax',
  secure: isProduction,
};

function serializeAccount(account, role) {
  return {
    id: account._id.toString(),
    name: account.name,
    email: account.email,
    role,
  };
}

function createSession(account, role, res) {
  const token = jwt.sign(
    { role },
    jwtSecret,
    {
      algorithm: 'HS256',
      audience: 'sernite-client',
      expiresIn: '8h',
      issuer: 'sernite-api',
      subject: account._id.toString(),
    },
  );

  res.cookie(cookieName, token, SESSION_OPTIONS);
  return serializeAccount(account, role);
}

async function registerUser(body, res) {
  const { name, email, password } = validateRegistration(body);
  const existing = await User.exists({ email });
  if (existing) {
    throw new AppError(409, 'An account with that email already exists.');
  }

  const passwordHash = await bcrypt.hash(password, PASSWORD_HASH_ROUNDS);
  const user = await User.create({ name, email, passwordHash });
  return createSession(user, 'user', res);
}

async function loginWithRole(body, role, res) {
  const { email, password } = validateLogin(body);
  const AccountModel = role === 'admin' ? Admin : User;
  const account = await AccountModel.findOne({ email }).select('+passwordHash');
  const passwordHash = account ? account.passwordHash : DUMMY_PASSWORD_HASH;
  const passwordMatches = await bcrypt.compare(password, passwordHash);

  if (!account || !passwordMatches || !account.isActive) {
    throw new AppError(401, 'Email or password is incorrect.');
  }

  return createSession(account, role, res);
}

async function getAccountForSession(userId, role) {
  const AccountModel = role === 'admin' ? Admin : role === 'user' ? User : null;
  if (!AccountModel) {
    return null;
  }

  const account = await AccountModel.findOne({ _id: userId, isActive: true }).select('_id name email');
  return account ? serializeAccount(account, role) : null;
}

function clearSession(res) {
  res.clearCookie(cookieName, SESSION_OPTIONS);
}

module.exports = {
  clearSession,
  createSession,
  getAccountForSession,
  loginWithRole,
  registerUser,
};
