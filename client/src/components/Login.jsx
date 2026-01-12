import React from "react";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Select Login Type</h2>

      <div style={{ display: "flex", flexDirection: "column", width: "250px" }}>
        <Link
          to="/student/login"
          style={{
            padding: "10px",
            backgroundColor: "#007bff",
            color: "#fff",
            textAlign: "center",
            textDecoration: "none",
            marginBottom: "10px",
            borderRadius: "5px",
          }}
        >
          Student Login
        </Link>

        <Link
          to="/clubs/login"
          style={{
            padding: "10px",
            backgroundColor: "#28a745",
            color: "#fff",
            textAlign: "center",
            textDecoration: "none",
            marginBottom: "10px",
            borderRadius: "5px",
          }}
        >
          Club Login
        </Link>

        <Link
          to="/admin/login"
          style={{
            padding: "10px",
            backgroundColor: "#6f42c1",
            color: "#fff",
            textAlign: "center",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          Admin Login
        </Link>
      </div>
    </div>
  );
}
