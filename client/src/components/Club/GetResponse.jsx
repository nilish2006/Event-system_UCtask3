import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function GetResponses() {
  const { eventId } = useParams();
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    const fetchResponses = async () => {
      const token = localStorage.getItem("club_token");

      const res = await axios.get(
        `http://localhost:5000/api/events/${eventId}/registrations`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setResponses(res.data || []);
    };

    fetchResponses();
  }, [eventId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Event Registrations</h2>

      {responses.map((r) => (
        <div key={r._id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <p><strong>Name:</strong> {r.studentName}</p>
          <p><strong>Email:</strong> {r.studentEmail}</p>
        </div>
      ))}
    </div>
  );
}
