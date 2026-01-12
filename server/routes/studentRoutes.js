const express = require("express");
const router = express.Router();

const {
  registerStudent,
  verifyOtp,
  loginStudent,
} = require("../controller/studentController");

router.post("/register", registerStudent);
router.post("/verify-otp", verifyOtp);
router.post("/login", loginStudent);

module.exports = router;
