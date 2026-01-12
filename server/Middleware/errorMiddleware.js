const multer = require("multer");

const errorMiddleware = (err, req, res, next) => {
  console.error("ERROR:", err);

  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message });
  }

  if (err.message === "Only image files are allowed") {
    return res.status(400).json({ message: err.message });
  }

  if (err.code === 11000) {
    return res.status(400).json({ message: "Duplicate field value entered" });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: Object.values(err.errors)
        .map((v) => v.message)
        .join(", "),
    });
  }

  res.status(err.statusCode || 500).json({
    message: err.message || "Server error",
  });
};

module.exports = errorMiddleware;
