export default function StatCard({ title, value, description, icon: Icon }) {
  return (
    <article className="admin-stat-card">
      <div className="admin-stat-top">
        <div className="admin-stat-title">{title}</div>

        <div className="admin-stat-icon">
          {Icon && <Icon size={21} strokeWidth={1.9} />}
        </div>
      </div>

      <h2 className="admin-stat-value">{value}</h2>

      <p className="admin-stat-description">{description}</p>
    </article>
  );
}
