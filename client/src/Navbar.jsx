import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#222",
        padding: "12px 18px",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <Link
        to="/"
        style={{ color: "#fff", textDecoration: "none", fontWeight: "bold" }}
      >
        Club & Event System
      </Link>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/choose-login" style={{ color: "#fff" }}>
          Login
        </Link>

        <Link to="/choose-register" style={{ color: "#fff" }}>
          Register
        </Link>

        <Link to="/events" style={{ color: "#fff" }}>
          Events
        </Link>
      </div>
    </nav>
  );
}
