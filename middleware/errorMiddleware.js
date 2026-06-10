// Global error handler for Express.
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode !== 200 ? res.statusCode : 500;

  if (err.name === 'CastError') {
    statusCode = 400;
  }

  if (err.name === 'ValidationError') {
    statusCode = 400;
  }

  res.status(statusCode).json({
    message: err.message || 'Server error',
  });
};

module.exports = { errorHandler };
