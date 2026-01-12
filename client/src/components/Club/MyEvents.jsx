import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MyEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const getEvents = async () => {
      const token = localStorage.getItem("club_token");

      const res = await axios.get(
        "http://localhost:5000/api/events/my-events",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setEvents(res.data || []);
    };

    getEvents();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Events</h2>

      {events.map((event) => (
        <div key={event._id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p><strong>Date:</strong> {event.date}</p>
        </div>
      ))}
    </div>
  );
}
