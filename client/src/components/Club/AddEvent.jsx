import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function AddEvent() {
  const [banner, setBanner] = useState(null);

  const handleFile = (e) => {
    setBanner(e.target.files[0]);
  };

  const submitEvent = async (e) => {
    e.preventDefault();

    const form = new FormData(e.target);
    form.append("banner", banner);

    const token = localStorage.getItem("club_token");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/events/add",
        form,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success("Event created!");
    } catch (err) {
      toast.error("Event creation failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Event</h2>

      <form onSubmit={submitEvent} style={{ display: "flex", flexDirection: "column", width: "300px" }}>
        <input type="text" name="title" placeholder="Event Title" required />
        <input type="text" name="description" placeholder="Description" required />
        <input type="date" name="date" required />
        <input type="text" name="location" placeholder="Location" required />
        <input type="file" name="banner" onChange={handleFile} required />

        <button type="submit" style={{ marginTop: "10px" }}>Create Event</button>
      </form>
    </div>
  );
}
