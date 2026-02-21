export function errorMiddleware(err, req, res, next) {
  console.error("❌ Error:", err);

  const status = err.statusCode || 500;
  const message = err.message || "Server error. Please try again.";

  res.status(status).json({
    success: false,
    code: err.code || "SERVER_ERROR",
    message,
  });
}
