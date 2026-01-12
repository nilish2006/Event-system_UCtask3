import React, { useEffect, useState } from "react";
import axios from "axios";

export default function StudentInfo() {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const loadStudent = async () => {
      const token = localStorage.getItem("student_token");

      const res = await axios.get("http://localhost:5000/api/student/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setStudent(res.data);
    };

    loadStudent();
  }, []);

  if (!student) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Info</h2>

      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Branch:</strong> {student.branch}</p>
      <p><strong>Year:</strong> {student.year}</p>
    </div>
  );
}
