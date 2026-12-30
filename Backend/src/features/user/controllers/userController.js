function getDashboard(req, res) {
  return res.json({ user: req.auth });
}

module.exports = { getDashboard };
