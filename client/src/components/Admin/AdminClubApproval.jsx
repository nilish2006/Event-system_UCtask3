import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function AdminClubApproval() {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);

  const adminToken = localStorage.getItem("admin_token");

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/admin/all-clubs",
          {
            headers: { Authorization: `Bearer ${adminToken}` },
          }
        );

        setClubs(res.data || []);
      } catch (err) {
        toast.error("Failed to fetch clubs");
      } finally {
        setLoading(false);
      }
    };

    fetchClubs();
  }, []);

  const handleApprove = async (clubId) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/approve-club/${clubId}`,
        {},
        {
          headers: { Authorization: `Bearer ${adminToken}` },
        }
      );

      toast.success("Club approved!");

      setClubs((prev) =>
        prev.map((c) => (c._id === clubId ? { ...c, isApproved: true } : c))
      );
    } catch (err) {
      toast.error("Approval failed");
    }
  };

  const handleReject = async (clubId) => {
    if (!window.confirm("Are you sure you want to delete this club?"))
      return;

    try {
      await axios.delete(
        `http://localhost:5000/api/admin/reject-club/${clubId}`,
        {
          headers: { Authorization: `Bearer ${adminToken}` },
        }
      );

      toast.success("Club removed");
      setClubs((prev) => prev.filter((c) => c._id !== clubId));
    } catch (err) {
      toast.error("Rejection failed");
    }
  };

  if (loading) return <p>Loading clubs...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin: Club Approval Panel</h2>

      {clubs.length === 0 ? (
        <p>No clubs found</p>
      ) : (
        clubs.map((club) => (
          <div
            key={club._id}
            style={{
              padding: "10px",
              border: "1px solid #ccc",
              marginBottom: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>{club.name}</h3>

            <p>
              <strong>Email:</strong> {club.email}
            </p>

            <p>
              <strong>Description:</strong> {club.description}
            </p>

            <p>
              <strong>Members:</strong> {club.membersCount}
            </p>

            <p>
              <strong>Verified:</strong> {club.isVerified ? "Yes" : "No"}
            </p>

            <p>
              <strong>Approved:</strong>{" "}
              {club.isApproved ? "✔ Yes" : "❌ No"}
            </p>

            {club.logo && (
              <img
                src={club.logo}
                alt="club logo"
                style={{ width: "80px", borderRadius: "50%" }}
              />
            )}

            <div style={{ marginTop: "10px" }}>
              {!club.isApproved && (
                <>
                  <button
                    onClick={() => handleApprove(club._id)}
                    style={{
                      background: "green",
                      padding: "7px 12px",
                      marginRight: "10px",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                    }}
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => handleReject(club._id)}
                    style={{
                      background: "red",
                      padding: "7px 12px",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                    }}
                  >
                    Reject & Delete
                  </button>
                </>
              )}

              {club.isApproved && (
                <span style={{ color: "green", fontWeight: "bold" }}>
                  ✔ Approved
                </span>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
