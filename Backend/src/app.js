const cors = require('cors');
const cookieParser = require('cookie-parser');
const express = require('express');
const errorHandler = require('./common/middleware/errorHandler');
const { clientOrigins } = require('./config/env');
const adminRoutes = require('./features/admin/routes/adminRoutes');
const authRoutes = require('./features/auth/routes/authRoutes');
const inquiryRoutes = require('./features/inquiries/routes/inquiryRoutes');
const userRoutes = require('./features/user/routes/userRoutes');

const app = express();
const allowedOrigins = new Set(clientOrigins);

app.disable('x-powered-by');
app.use((req, res, next) => {
  const origin = req.get('origin');
  const isStateChanging = !['GET', 'HEAD', 'OPTIONS'].includes(req.method);
  if (isStateChanging && origin && !allowedOrigins.has(origin)) {
    return res.status(403).json({ message: 'Request origin is not allowed.' });
  }
  return next();
});
app.use(cors({ origin: clientOrigins, credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/contacts', inquiryRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
app.use(errorHandler);

module.exports = app;
