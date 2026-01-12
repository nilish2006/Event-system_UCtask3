import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function StudentOtp() {
  const navigate = useNavigate();
  const email = localStorage.getItem("student_email");

  const [otp, setOtp] = useState("");

  const verifyOtp = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/student/verify-otp",
        { email, otp }
      );

      toast.success("Student authenticated!");
      localStorage.setItem("student_token", res.data.token);

      navigate("/student/info");
    } catch (err) {
      toast.error("Invalid OTP");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Verify OTP (Student)</h2>

      <form
        onSubmit={verifyOtp}
        style={{ display: "flex", flexDirection: "column", width: "300px" }}
      >
        <input
          placeholder="Enter OTP"
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button type="submit" style={{ marginTop: "10px" }}>
          Verify
        </button>
      </form>
    </div>
  );
}
