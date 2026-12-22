export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  })
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error)

  if (error?.name === 'ValidationError') {
    const details = Object.values(error.errors).map((item) => item.message)
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: details,
    })
  }

  console.error(error)
  return res.status(error.status || 500).json({
    success: false,
    message: error.status ? error.message : 'An unexpected server error occurred.',
  })
}
