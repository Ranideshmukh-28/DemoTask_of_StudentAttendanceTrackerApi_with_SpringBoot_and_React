export default function ErrorBanner({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="error">
      <div>⚠️ {message}</div>
      {onRetry && (
        <button className="btn btn-outline" onClick={onRetry} aria-label="Retry">
          Retry
        </button>
      )}
    </div>
  );
}
