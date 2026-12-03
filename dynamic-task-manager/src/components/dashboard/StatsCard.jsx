export default function StatsCard({ label, value, icon: Icon, color }) {
  return (
    <article className="stats-card">
      <div className={`stats-icon ${color}`}>
        <Icon size={21} strokeWidth={2} aria-hidden="true" />
      </div>

      <div className="stats-content">
        <p>{label}</p>

        <h3 aria-label={`${label}: ${value}`}>{value}</h3>
      </div>
    </article>
  );
}
