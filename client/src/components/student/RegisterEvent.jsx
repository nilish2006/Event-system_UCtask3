import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

export default function RegisterEvent() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/events/${eventId}`
        );
        setEvent(res.data);
      } catch (err) {
        toast.error("Failed to load event");
      }
    };
    loadEvent();
  }, [eventId]);

  const registerNow = async () => {
    try {
      const token = localStorage.getItem("student_token");

      await axios.post(
        `http://localhost:5000/api/events/${eventId}/register`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success("Successfully registered!");
    } catch (err) {
      toast.error("Registration failed");
    }
  };

  if (!event) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      <p><strong>Date:</strong> {event.date}</p>

      <button onClick={registerNow} style={{ marginTop: "10px" }}>
        Register for this Event
      </button>
    </div>
  );
}
