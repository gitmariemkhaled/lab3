// middlewares/errorHandler.js
const AppError = require("../utils/appError");

// Global error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error("🔥 Error:", err);

  // لو الخطأ جاي من AppError custom
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  // لو الخطأ جاي من Mongoose
  if (err.name === "ValidationError") {
    return res.status(400).json({
      status: "error",
      message: "Validation failed",
      details: err.message,
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      status: "error",
      message: `Invalid ${err.path}: ${err.value}`,
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      status: "error",
      message: "Duplicate key error (email or unique field already exists)",
    });
  }

  // fallback لأي خطأ غير معروف
  return res.status(500).json({
    status: "error",
    message: "Something went wrong on the server",
  });
};

module.exports = errorHandler;
