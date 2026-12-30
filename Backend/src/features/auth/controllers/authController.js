const {
  clearSession,
  loginWithRole,
  registerUser,
} = require('../services/authService');

async function register(req, res) {
  const user = await registerUser(req.body, res);
  return res.status(201).json({ user });
}

async function loginUser(req, res) {
  const user = await loginWithRole(req.body, 'user', res);
  return res.json({ user });
}

async function loginAdmin(req, res) {
  const admin = await loginWithRole(req.body, 'admin', res);
  return res.json({ user: admin });
}

function currentSession(req, res) {
  return res.json({ user: req.auth });
}

function logout(req, res) {
  clearSession(res);
  return res.status(204).end();
}

module.exports = { currentSession, loginAdmin, loginUser, logout, register };
