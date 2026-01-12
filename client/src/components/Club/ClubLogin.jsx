import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function ClubLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/clubs/login",
        form
      );

      toast.success("OTP sent to email");
      localStorage.setItem("club_email", form.email);
      navigate("/clubs/otp");
    } catch (err) {
      toast.error("Login failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Club Login</h2>

      <form onSubmit={submitLogin} style={{ display: "flex", flexDirection: "column", width: "300px" }}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

        <button type="submit" style={{ marginTop: "10px" }}>Login</button>
      </form>
    </div>
  );
}
