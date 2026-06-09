function logger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
}

function authGuard(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

function errorMiddleware(err, req, res, next) {
  console.error(err.message);
  res.status(err.statusCode || 500).json({ error: err.message });
}

module.exports = { logger, authGuard, errorMiddleware };
