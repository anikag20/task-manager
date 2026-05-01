module.exports = (err, req, res, next) => {
  console.error('❌ Error:', err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500);

  if (req.headers.accept && req.headers.accept.includes('text/html')) {
    return res.render('error', {
      message: err.message || 'Something went wrong',
      error: process.env.NODE_ENV === 'development' ? err : {}
    });
  }

  res.json({
    message: err.message || 'Internal Server Error'
  });
};