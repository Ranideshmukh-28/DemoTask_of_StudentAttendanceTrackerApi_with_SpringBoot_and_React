export default function Loader({ label = "Loading..." }) {
  return (
    <div className="loader">
      <div className="spinner" aria-hidden="true"></div>
      <span>{label}</span>
    </div>
  );
}
