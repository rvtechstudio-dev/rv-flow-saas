const errorHandler = (err, req, res, next) => {
  const statusCode =
    res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  let message = err.message || 'Internal Server Error';

  if (err.name === 'CastError') {
    message = 'Invalid resource ID format';
  }

  if (err.code === 11000) {
    message = 'Duplicate field value entered';
  }

  if (err.name === 'ValidationError') {
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
  }

  res.status(statusCode === 500 && err.name === 'ValidationError' ? 400 : statusCode).json({
    success: false,
    message,
  });
};

export default errorHandler;