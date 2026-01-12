const mongoose = require("mongoose");

const registrationFieldSchema = new mongoose.Schema(
  {
    label: {
      type: String, 
      required: true,
    },
    fieldType: {
      type: String, 
      enum: ["text", "email", "number"],
      default: "text",
    },
    required: {
      type: Boolean,
      default: false,
    },
  },
  { _id: false }
);

module.exports = mongoose.model(
  "Event",
  new mongoose.Schema(
    {
      title: String,
      description: String,
      date: Date,
      location: String,
      bannerUrl: { type: String },
      club: { type: mongoose.Schema.Types.ObjectId, ref: "Club" },
      createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      registeredStudents: [
        { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
      ],
      registrationFields: [registrationFieldSchema],
    },
    { timestamps: true }
  )
);
