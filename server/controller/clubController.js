const Club = require("../models/Club");
const cloudinary = require("../config/cloudinary");

const uploadToCloudinary = (buffer, folder) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      { folder },
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    ).end(buffer);
  });

exports.createClub = async (req, res, next) => {
  try {
    let logoUrl;

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, "clubs");
      logoUrl = result.secure_url;
    }

    const club = await Club.create({
      name: req.body.name,
      email: req.body.email,
      description: req.body.description,
      logoUrl,
      createdBy: req.user._id,
      isApproved: false,
    });

    res.status(201).json(club);
  } catch (err) {
    next(err);
  }
};

exports.getClubs = async (req, res, next) => {
  try {
    const clubs = await Club.find().populate("createdBy", "name email");
    res.json(clubs);
  } catch (err) {
    next(err);
  }
};

exports.getClub = async (req, res, next) => {
  try {
   const club = await Club.findById(req.params.id).populate(
  "createdBy",
  "name email"
);
if (!club) return res.status(404).json({ message: "Club not found" });
    res.json(club);
  } catch (err) {
    next(err);
  }
};

exports.updateClub = async (req, res, next) => {
  try {
    const update = {
      name: req.body.name,
      email: req.body.email,
      description: req.body.description,
    };

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, "clubs");
      update.logoUrl = result.secure_url;
    }

    const club = await Club.findByIdAndUpdate(req.params.id, update, {
      new: true,
    });
    if (!club) return res.status(404).json({ message: "Club not found" });

    res.json(club);
  } catch (err) {
    next(err);
  }
};

exports.deleteClub = async (req, res, next) => {
  try {
    const club = await Club.findByIdAndDelete(req.params.id);
    if (!club) return res.status(404).json({ message: "Club not found" });

    res.json({ message: "Club deleted" });
  } catch (err) {
    next(err);
  }
};
