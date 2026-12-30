export default function StatusBadge({ status }) {
  const normalized = (status || '').toLowerCase();
  let variantClass = 'status-badge--inactive';

  if (normalized === 'active') {
    variantClass = 'status-badge--active';
  } else if (normalized === 'on leave') {
    variantClass = 'status-badge--leave';
  }

  return (
    <span className={`status-badge ${variantClass}`}>
      <span className="status-badge__dot" aria-hidden="true" />
      {status}
    </span>
  );
}
