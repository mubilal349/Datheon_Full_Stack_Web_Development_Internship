export default function DashboardLayout({ children }) {
  return (
    <main className="dashboard-container">
      <div className="dashboard-content">{children}</div>
    </main>
  );
}
