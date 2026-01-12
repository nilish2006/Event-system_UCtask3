import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function StudentRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    year: "",
    branch: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const registerStudent = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/student/register", form);

      toast.success("OTP sent to email");
      localStorage.setItem("student_email", form.email);

      navigate("/student/otp");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Registration</h2>

      <form
        onSubmit={registerStudent}
        style={{ display: "flex", flexDirection: "column", width: "300px" }}
      >
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" placeholder="Password" onChange={handleChange} required />
        <input name="year" placeholder="Year" onChange={handleChange} required />
        <input name="branch" placeholder="Branch" onChange={handleChange} required />

        <button type="submit" style={{ marginTop: "10px" }}>
          Register
        </button>
      </form>
    </div>
  );
}
