function errorHandler(error, _req, res, _next) {
  console.error('[api] Request failed:', error.message);

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      error: 'ValidationError',
      message: error.message,
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      error: 'CastError',
      message: error.message,
    });
  }

  return res.status(500).json({
    error: 'InternalServerError',
    message: 'Unexpected server error',
  });
}

module.exports = {
  errorHandler,
};
