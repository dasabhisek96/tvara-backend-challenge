const errorHandler = (err, req, res, next) => {
  console.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  });


  let statusCode = 500;
  let message = 'Internal Server Error';
  let details = null;
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Error';
    details = err.details;
  } else if (err.message.includes('duplicate key value')) {
    statusCode = 409;
    message = 'Resource already exists';
  } else if (err.message.includes('not found') || err.message.includes('No rows')) {
    statusCode = 404;
    message = 'Resource not found';
  } else if (err.message.includes('permission') || err.message.includes('unauthorized')) {
    statusCode = 403;
    message = 'Access forbidden';
  } else if (err.message.includes('authentication') || err.message.includes('invalid token')) {
    statusCode = 401;
    message = 'Authentication required';
  } else if (err.statusCode) {
    statusCode = err.statusCode;
    message = err.message;
  }
  if (process.env.NODE_ENV === 'production' && statusCode === 500) {
    message = 'Something went wrong';
  }

  const errorResponse = {
    success: false,
    error: message,
    ...(details && { details }),
    ...(process.env.NODE_ENV === 'development' && statusCode === 500 && { stack: err.stack })
  };

  res.status(statusCode).json(errorResponse);
};
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.path}`
  });
};

module.exports = {
  errorHandler,
  notFoundHandler
}; 