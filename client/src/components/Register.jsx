import React from "react";
import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Select Registration Type</h2>

      <div style={{ display: "flex", flexDirection: "column", width: "250px" }}>
        <Link
          to="/student/register"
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
          Student Registration
        </Link>

        <Link
          to="/clubs/register"
          style={{
            padding: "10px",
            backgroundColor: "#28a745",
            color: "#fff",
            textAlign: "center",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          Club Registration
        </Link>
      </div>
    </div>
  );
}
