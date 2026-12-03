import { CheckCircle2, ListTodo, Target, Zap } from "lucide-react";

export default function Stats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const active = total - completed;
  const rate = total ? Math.round((completed / total) * 100) : 0;

  const stats = [
    { label: "Total tasks", value: total, icon: ListTodo, tone: "blue" },
    { label: "In progress", value: active, icon: Zap, tone: "orange" },
    { label: "Completed", value: completed, icon: CheckCircle2, tone: "green" },
    { label: "Completion rate", value: `${rate}%`, icon: Target, tone: "purple" },
  ];

  return (
    <section className="stats-grid" aria-label="Productivity overview">
      {stats.map(({ label, value, icon: Icon, tone }) => (
        <article className="stat-card" key={label}>
          <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
          <div><p>{label}</p><strong>{value}</strong></div>
        </article>
      ))}
    </section>
  );
}
