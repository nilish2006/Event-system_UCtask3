import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

export default function RegistrationList() {
  const { eventId } = useParams();
  const [list, setList] = useState([]);

  useEffect(() => {
    const loadRegistrations = async () => {
      try {
        const token = localStorage.getItem("club_token");

        const res = await axios.get(
          `http://localhost:5000/api/events/${eventId}/registrations`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setList(res.data || []);
      } catch (err) {
        toast.error("Failed to load registration list");
      }
    };

    loadRegistrations();
  }, [eventId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Event Registrations</h2>

      {list.length === 0 ? (
        <p>No registrations yet.</p>
      ) : (
        list.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <p>
              <strong>Name:</strong> {item.studentName}
            </p>
            <p>
              <strong>Email:</strong> {item.studentEmail}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
