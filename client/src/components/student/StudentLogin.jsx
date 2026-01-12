import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function StudentLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const loginStudent = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/student/login", form);

      toast.success("OTP sent to email");
      localStorage.setItem("student_email", form.email);

      navigate("/student/otp");
    } catch (err) {
      toast.error("Invalid email or password");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Login</h2>

      <form
        onSubmit={loginStudent}
        style={{ display: "flex", flexDirection: "column", width: "300px" }}
      >
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" placeholder="Password" onChange={handleChange} required />

        <button type="submit" style={{ marginTop: "10px" }}>
          Login
        </button>
      </form>
    </div>
  );
}
