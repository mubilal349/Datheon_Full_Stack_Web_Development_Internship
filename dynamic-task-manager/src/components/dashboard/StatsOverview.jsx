import { ListTodo, Clock, CheckCircle2, Target } from "lucide-react";

import StatsCard from "./StatsCard";

import { calculateStatistics } from "../../utils/taskHelpers";

export default function StatsOverview({ tasks }) {
  const stats = calculateStatistics(tasks);

  const cards = [
    {
      label: "Total Tasks",
      value: stats.total,
      icon: ListTodo,
      color: "blue",
    },
    {
      label: "Active Tasks",
      value: stats.active,
      icon: Clock,
      color: "orange",
    },
    {
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle2,
      color: "green",
    },
    {
      label: "Completion Rate",
      value: `${stats.completionRate}%`,
      icon: Target,
      color: "purple",
    },
  ];

  return (
    <section className="stats-grid" aria-label="Task productivity statistics">
      {cards.map((card) => (
        <StatsCard key={card.label} {...card} />
      ))}
    </section>
  );
}
