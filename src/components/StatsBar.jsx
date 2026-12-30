export default function StatsBar({ employees }) {
  const total = employees.length;
  const active = employees.filter((e) => e.status === 'Active').length;
  const onLeave = employees.filter((e) => e.status === 'On Leave').length;
  const inactive = employees.filter((e) => e.status === 'Inactive').length;

  const stats = [
    { label: 'Total Employees', value: total, tone: 'neutral' },
    { label: 'Active', value: active, tone: 'success' },
    { label: 'On Leave', value: onLeave, tone: 'warning' },
    { label: 'Inactive', value: inactive, tone: 'muted' },
  ];

  return (
    <section className="stats-grid" aria-label="Employee summary metrics">
      {stats.map((stat) => (
        <div key={stat.label} className={`stat-card stat-card--${stat.tone}`}>
          <span className="stat-card__label">{stat.label}</span>
          <strong className="stat-card__value">{stat.value}</strong>
        </div>
      ))}
    </section>
  );
}
