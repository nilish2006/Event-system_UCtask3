import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ClubInfo() {
  const [club, setClub] = useState(null);

  useEffect(() => {
    const getClub = async () => {
      const token = localStorage.getItem("club_token");

      const res = await axios.get(
        "http://localhost:5000/api/clubs/me",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setClub(res.data);
    };

    getClub();
  }, []);

  if (!club) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Club Information</h2>

      <p><strong>Name:</strong> {club.name}</p>
      <p><strong>Email:</strong> {club.email}</p>
      <p><strong>Members:</strong> {club.membersCount}</p>

      {club.logo && (
        <img src={club.logo} alt="logo" width="120" style={{ borderRadius: "10px" }} />
      )}
    </div>
  );
}
