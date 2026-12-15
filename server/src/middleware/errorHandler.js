function notFound(req, res) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message || 'Something went wrong';

  if (err.type === 'entity.too.large') { status = 413; message = 'Payload too large (max 1 MB)'; }
  else if (err.type === 'entity.parse.failed') { status = 400; message = 'Malformed request body'; }
  else if (err.name === 'ValidationError') { status = 400; }

  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Internal server error' : message });
}

module.exports = { notFound, errorHandler };