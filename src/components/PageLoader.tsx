/**
 * Shared full-page loading state used while auth/data is resolving.
 * Announced to screen readers via role="status".
 */
export function PageLoader({ label = 'Loading...' }: { label?: string }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-background"
      role="status"
      aria-live="polite"
    >
      <div className="animate-pulse text-primary text-xl font-semibold">{label}</div>
    </div>
  );
}
