const express = require("express");
const router = express.Router();

const {
  createNotification,
  getMyNotifications,
  markAsRead,
} = require("../controller/notificationController");

const auth = require("../Middleware/authMiddleware");

router.post("/", createNotification);
router.get("/me", auth, getMyNotifications);
router.patch("/:id/read", auth, markAsRead);

module.exports = router;
