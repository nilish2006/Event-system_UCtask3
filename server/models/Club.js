const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Club",
  new mongoose.Schema(
    {
      name: String,
      email: String,
      description: String,
      logoUrl: String,
      createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    },
    { timestamps: true }
  )
);


