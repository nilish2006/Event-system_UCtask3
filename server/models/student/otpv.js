const mongoose = require("mongoose");

module.exports = mongoose.model(
  "OtpVerification",
  new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    otp: String,
    expiresAt: Date,
  })
);
