import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>Welcome to Club & Event Management System</h1>
      <p>Your one-stop platform for events, clubs, and student engagement.</p>

      <div style={{ marginTop: "20px" }}>
        <Link
          to="/choose-login"
          style={{
            padding: "10px 20px",
            backgroundColor: "blue",
            color: "white",
            marginRight: "20px",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          Login
        </Link>

        <Link
          to="/choose-register"
          style={{
            padding: "10px 20px",
            backgroundColor: "green",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          Register
        </Link>
      </div>
    </div>
  );
}
