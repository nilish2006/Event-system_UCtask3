const bcrypt = require("bcryptjs");
const transporter = require("../config/email");

const OtpVerification = require("../models/student/otpv");
const Student = require("../models/student/student");
const Club = require("../models/Club");


const sendOTP = async (name, email, res) => {
  try {
    const otp = `${Math.floor(1000 + Math.random() * 9000)}`;
    const hashedOTP = await bcrypt.hash(otp, 10);

    const student = await Student.findOne({ email });
    if (!student) {
      console.error("Student not found for email", email);
      if (res) return res.status(404).send("Student not found");
      return;
    }

    await OtpVerification.deleteMany({ userId: student._id });

    await OtpVerification.create({
      userId: student._id,
      otp: hashedOTP,
      createdAt: Date.now(),
      expiresAt: Date.now() + 5 * 60 * 1000,
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Verify Your Email - Club & Event Management System",
      html: `
        <p>Dear <b>${name}</b>,</p>
        <p>Your OTP for verification is:</p>
        <h2>${otp}</h2>
        <p>This OTP will expire in <b>5 minutes</b>.</p>
        <p>Thank you,<br>Club & Event Management System</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(` OTP sent to ${email}`);
  } catch (error) {
    console.error(" Error sending OTP:", error);
    if (res) res.status(500).send("Internal Server Error");
  }
};



const sendRegistrationConfirmation = async (student, event) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: student.email,
      subject: `Registration Confirmed: ${event.title}`,
      html: `
        <p>Dear <b>${student.name}</b>,</p>
        <p>You have successfully registered for the event: <b>${event.title}</b>.</p>
        <p><b>Date:</b> ${
          event.date ? new Date(event.date).toLocaleString() : "TBD"
        }</p>
        <p><b>Location:</b> ${event.location || "TBD"}</p>
        <p>We look forward to your participation!</p>
        <hr/>
        <p>Club & Event Management System</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Registration confirmation sent to ${student.email}`);
  } catch (error) {
    console.error(" Error sending registration confirmation:", error);
  }
};


const sendAdminClubAlert = async (clubName, clubEmail) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Club Registration Alert: ${clubName}`,
      html: `
        <h2> New Club Registration</h2>
        <p>A new club has been created and requires your approval:</p>
        <p><b>Club Name:</b> ${clubName}</p>
        <p><b>Club Email:</b> ${clubEmail}</p>
        <p>Please log in to the admin dashboard to approve or reject this club.</p>
        <hr/>
        <p>Club & Event Management System</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(` Admin alert sent for new club: ${clubName}`);
  } catch (error) {
    console.error(" Error sending admin alert:", error);
  }
};


const sendEventNotificationEmail = async (email, name, event) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `New Event Alert: ${event.title}`,
      html: `
      <h2> New Event Posted!</h2>
        <p>Dear <b>${name}</b>,</p>
        <p>A new event has been posted:</p>
        <h3>${event.title}</h3>
        <p><b>Date:</b> ${new Date(event.date)}</p>
        <p><b>Location:</b> ${event.location}</p>
        <p>${event.description}</p>
        <p>Register now to participate!</p>
        <hr/>
        <p>Club & Event Management System</p>
      `,
    };
    await transporter.sendMail(mailOptions);
    console.log(`Event notification sent to ${email}`);
  } catch (error) {
    console.error(" Error sending event notification email:", error);
  }
};


module.exports = {
  sendOTP,
  sendRegistrationConfirmation,
  sendAdminClubAlert,
  sendEventNotificationEmail,
};
