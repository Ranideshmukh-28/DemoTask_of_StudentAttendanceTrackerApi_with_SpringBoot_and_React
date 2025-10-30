import { useState } from "react";

export default function AddStudentForm({ onSuccessRefresh }) {
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const trimmed = name.trim();
    if (!trimmed) {
      setError("Name is required.");
      return;
    }

    try {
      setSubmitting(true);

      // ✅ Direct API call inside component
      const response = await fetch("http://localhost:8080/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmed,
          present: false // Default
        })
      });

      if (!response.ok) {
        throw new Error("Failed to add student");
      }

      setName("");

      // ✅ Refresh UI after adding
      onSuccessRefresh();

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} aria-label="Add Student">
      <h3>Add New Student</h3>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={submitting}
        />
      </div>
      {error && <div className="field-error">{error}</div>}
      <button className="btn" disabled={submitting}>
        {submitting ? "Adding..." : "Add"}
      </button>
    </form>
  );
}
