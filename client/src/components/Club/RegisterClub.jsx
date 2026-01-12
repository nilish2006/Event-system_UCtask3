import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function RegisterClub() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    membersCount: "",
    email: "",
    password: "",
  });

  const [logo, setLogo] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogo = (e) => {
    setLogo(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("description", form.description);
      fd.append("membersCount", form.membersCount);
      fd.append("email", form.email);
      fd.append("password", form.password);
      fd.append("logo", logo);

      const res = await axios.post(
        "http://localhost:5000/api/clubs/register",
        fd
      );

      toast.success("OTP sent to email");
      localStorage.setItem("club_email", form.email);
      navigate("/clubs/otp");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Register Club</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", width: "300px" }}>
        <input type="text" name="name" placeholder="Club Name" onChange={handleChange} required />
        <input type="text" name="description" placeholder="Description" onChange={handleChange} required />
        <input type="number" name="membersCount" placeholder="Members Count" onChange={handleChange} required />
        <input type="file" name="logo" onChange={handleLogo} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

        <button type="submit" style={{ marginTop: "10px" }}>Register</button>
      </form>
    </div>
  );
}
