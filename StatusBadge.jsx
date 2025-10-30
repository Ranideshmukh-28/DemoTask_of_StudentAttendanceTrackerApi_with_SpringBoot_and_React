export default function StatusBadge({ status }) {
  const present = status?.toLowerCase() === "present";
  return (
    <span className={`badge ${present ? "badge-green" : "badge-red"}`}>
      <span className="dot" />
      {present ? "Present" : "Absent"}
    </span>
  );
}
