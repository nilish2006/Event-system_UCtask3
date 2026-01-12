const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Student = require("../models/student/student");
const OtpVerification = require("../models/student/otpv");

const { sendOTP } = require("../services/emailservice");


const registerStudent = async (req, res) => {
  try {
    const { name, email, password, department, year, rollNo } = req.body;

    const exist = await Student.findOne({ email });
    if (exist) {
      return res.json({ error: "Student already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await Student.create({
      name,
      email,
      password: hashedPassword,
      department,
      year,
      rollNo,
      isVerified: false,
      role: "student",
    });

    await sendOTP(name, email, res);

    res.json({
      success: true,
      message: "OTP sent to email",
      studentId: student._id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Registration failed" });
  }
};

const verifyOtp = async (req, res) => {
  try {
    const { userId, otp } = req.body;

    const record = await OtpVerification.findOne({ userId });
    if (!record) {
      return res.json({ error: "OTP not found" });
    }

    const validOtp = await bcrypt.compare(otp, record.otp);
    if (!validOtp || record.expiresAt < Date.now()) {
      return res.json({ error: "Invalid or expired OTP" });
    }

    await Student.findByIdAndUpdate(userId, { isVerified: true });
    await OtpVerification.deleteMany({ userId });

    res.json({
      success: true,
      message: "OTP verified successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "OTP verification failed" });
  }
};

const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });
    if (!student) {
      return res.json({ error: "Student not found" });
    }

    if (!student.isVerified) {
      return res.json({ error: "Please verify OTP first" });
    }

    const match = await bcrypt.compare(password, student.password);
    if (!match) {
      return res.json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: student._id, role: "student" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
    });

    res.json({
      success: true,
      token,
      student,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
};

module.exports = {
  registerStudent,
  verifyOtp,
  loginStudent,
};
