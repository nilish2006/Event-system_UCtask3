const express = require("express");
const router = express.Router();

const auth = require("../Middleware/authMiddleware");
const authorize = require("../Middleware/authorize");
const upload = require("../Middleware/uploadMiddleware");

const {
  createEvent,
  getEvents,
  getEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  getRegisteredStudents,
} = require("../controller/eventController");

router.get("/", getEvents);
router.get("/:id", getEvent);

router.post(
  "/",
  auth,
  authorize("clubAdmin"),
  upload.single("banner"),
  createEvent
);

router.put(
  "/:id",
  auth,
  authorize("clubAdmin"),
  upload.single("banner"),
  updateEvent
);

router.delete(
  "/:id",
  auth,
  authorize("clubAdmin"),
  deleteEvent
);

router.get(
  "/:eventId/registrations",
  auth,
  authorize("clubAdmin"),
  getRegisteredStudents
);

router.post(
  "/register",
  auth,
  authorize("student"),
  registerForEvent
);

module.exports = router;
