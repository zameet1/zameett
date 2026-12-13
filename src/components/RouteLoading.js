export default function RouteLoading() {
  return (
    <div className="route-loading" role="status" aria-live="polite" aria-busy="true">
      <div className="route-loading-mark" aria-hidden="true">Z</div>
      <p>Preparing your Zameett experience...</p>
    </div>
  );
}
