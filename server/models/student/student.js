const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Student",
  new mongoose.Schema(
    {
      name: String,
      email: { type: String, unique: true },
      password: String,
      department: String,
      year: String,
      rollNo: String,
      isVerified: { type: Boolean, default: false },
    },
    { timestamps: true }
  )
);
