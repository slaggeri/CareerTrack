export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(item => item.message);
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }
  if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid application ID' });
  if (err.code === 11000) return res.status(409).json({ success: false, message: 'A matching record already exists' });
  res.status(err.statusCode || 500).json({ success: false, message: err.message || 'Internal server error' });
}
