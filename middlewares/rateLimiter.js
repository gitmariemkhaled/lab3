const rateLimit = require("express-rate-limit");

const rateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // ⏱️ دقيقة واحدة
  max: 5, // 🧮 أقصى عدد طلبات من نفس الـ IP خلال الدقيقة
  message: {
    status: "error",
    message: "Too many requests, please try again after a minute.",
  },
  headers: true,
});

module.exports = rateLimiter;
