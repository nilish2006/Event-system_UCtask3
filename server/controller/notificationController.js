const Notification = require("../models/Notification");

exports.createNotification = async (req, res, next) => {
  try {
    const { user, title, message } = req.body;

    const notification = await Notification.create({
      user,
      title,
      message,
    });

    res.status(201).json(notification);
  } catch (err) {
    next(err);
  }
};

exports.getMyNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(notifications);
  } catch (err) {
    next(err);
  }
};

exports.markAsRead = async (req, res, next) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { isRead: true },
      { new: true }
    );

    if (!notification)
      return res.status(404).json({ message: "Notification not found" });

    res.json(notification);
  } catch (err) {
    next(err);
  }
};
