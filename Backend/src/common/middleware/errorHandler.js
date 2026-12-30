function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: 'An account with that email already exists.' });
  }

  if (error.name === 'ValidationError' || error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'The request data is invalid.' });
  }

  const statusCode = error.statusCode || 500;
  if (statusCode >= 500) {
    console.error(error);
  }

  return res.status(statusCode).json({
    message: statusCode >= 500 ? 'Internal server error.' : error.message,
  });
}

module.exports = errorHandler;
