import { useState } from "react";
import StatusBadge from "./StatusBadge";

export default function StudentRow({ student, refreshList }) {
  const [loading, setLoading] = useState(false);

  async function toggleAttendance() {
    try {
      setLoading(true);

      await fetch(`http://localhost:8080/api/students/attendance/${student.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        }
      });

      refreshList();

    } catch (error) {
      console.error("Toggle failed", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="row">
      <div className="cell name">{student.name}</div>

      <div className="cell status">
        <StatusBadge status={student.present ? "present" : "absent"} />
      </div>

      <div className="cell action">
        <button
          disabled={loading}
          className="btn"
          onClick={toggleAttendance}
        >
          {student.present ? "Mark Absent" : "Mark Present"}
        </button>
      </div>
    </div>
  );
}
