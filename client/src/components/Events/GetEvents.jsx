import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export default function GetEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/events/all");
        setEvents(res.data || []);
      } catch (err) {
        toast.error("Failed to load events");
      }
    };

    loadEvents();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Events</h2>

      {events.length === 0 ? (
        <p>No events available.</p>
      ) : (
        events.map((event) => (
          <div
            key={event._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>{event.title}</h3>
            <p>{event.description}</p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(event.date).toLocaleDateString()}
            </p>

            {event.banner && (
              <img
                src={event.banner}
                alt="banner"
                style={{ width: "100%", borderRadius: "10px", marginTop: "10px" }}
              />
            )}

            <Link
              to={`/student/register-event/${event._id}`}
              style={{
                marginTop: "10px",
                display: "inline-block",
                padding: "6px 12px",
                background: "blue",
                color: "#fff",
                textDecoration: "none",
                borderRadius: "5px",
              }}
            >
              Register For Event
            </Link>
          </div>
        ))
      )}
    </div>
  );
}
