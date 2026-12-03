import { useMemo, useState } from "react";

import {
  Activity,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock3,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Paperclip,
  Search,
  ShieldCheck,
  Sun,
  Users,
  X,
  XCircle,
} from "lucide-react";

import useTasks from "../../hooks/useTasks";
import { getUsers } from "../../utils/authStorage";
import { formatDate } from "../../utils/dateUtils";

import "./admin.css";

// ==========================================
// HELPERS
// ==========================================

function getTaskStatus(task) {
  return task.status || (task.completed ? "approved" : "in-progress");
}

function getStatusLabel(status) {
  const labels = {
    "in-progress": "In Progress",
    "under-review": "Pending Review",
    approved: "Approved",
    rejected: "Rejected",
  };

  return labels[status] || "In Progress";
}

function safeDate(date) {
  if (!date) return "—";
  return formatDate(date);
}

function getTaskActivityDate(task) {
  return task.submittedAt || task.createdAt || task.updatedAt;
}

// ==========================================
// ADMIN DASHBOARD
// ==========================================

export default function AdminDashboard({
  user,
  theme,
  onToggleTheme,
  onLogout,
}) {
  const { tasks, approveTask, rejectTask } = useTasks(user.id, true);

  const [activePage, setActivePage] = useState("overview");
  const [search, setSearch] = useState("");
  const [taskFilter, setTaskFilter] = useState("under-review");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [rejectingTask, setRejectingTask] = useState(null);
  const [reviewComment, setReviewComment] = useState("");
  const [rejectError, setRejectError] = useState("");

  const users = useMemo(() => getUsers(), []);

  const userMap = useMemo(
    () => new Map(users.map((item) => [item.id, item])),
    [users],
  );

  // ==========================================
  // STATISTICS
  // ==========================================

  const stats = useMemo(() => {
    const pending = tasks.filter(
      (task) => getTaskStatus(task) === "under-review",
    ).length;

    const approved = tasks.filter(
      (task) => getTaskStatus(task) === "approved",
    ).length;

    const rejected = tasks.filter(
      (task) => getTaskStatus(task) === "rejected",
    ).length;

    const inProgress = tasks.filter(
      (task) => getTaskStatus(task) === "in-progress",
    ).length;

    return {
      totalTasks: tasks.length,
      totalUsers: users.length,
      pending,
      approved,
      rejected,
      inProgress,
    };
  }, [tasks, users]);

  // ==========================================
  // LAST SEVEN DAYS ACTIVITY
  // ==========================================

  const weeklyActivity = useMemo(() => {
    const today = new Date();

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);

      date.setDate(today.getDate() - (6 - index));

      const count = tasks.filter((task) => {
        const activityDate = getTaskActivityDate(task);

        if (!activityDate) return false;

        const parsedDate = new Date(activityDate);

        return (
          !Number.isNaN(parsedDate.getTime()) &&
          parsedDate.toDateString() === date.toDateString()
        );
      }).length;

      return {
        label: date.toLocaleDateString("en-US", {
          weekday: "short",
        }),
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        count,
      };
    });
  }, [tasks]);

  const maximumActivity = Math.max(
    1,
    ...weeklyActivity.map((day) => day.count),
  );

  // ==========================================
  // TASK STATUS DISTRIBUTION
  // ==========================================

  const statusDistribution = useMemo(() => {
    const total = stats.totalTasks || 1;

    return [
      {
        label: "Approved",
        count: stats.approved,
        color: "var(--success)",
        percentage: (stats.approved / total) * 100,
      },
      {
        label: "Pending Review",
        count: stats.pending,
        color: "var(--warning)",
        percentage: (stats.pending / total) * 100,
      },
      {
        label: "Rejected",
        count: stats.rejected,
        color: "var(--danger)",
        percentage: (stats.rejected / total) * 100,
      },
      {
        label: "In Progress",
        count: stats.inProgress,
        color: "var(--primary)",
        percentage: (stats.inProgress / total) * 100,
      },
    ];
  }, [stats]);

  const approvedEnd = statusDistribution[0].percentage;
  const pendingEnd = approvedEnd + statusDistribution[1].percentage;
  const rejectedEnd = pendingEnd + statusDistribution[2].percentage;

  const statusChartStyle =
    stats.totalTasks > 0
      ? {
          background: `conic-gradient(
            var(--success) 0% ${approvedEnd}%,
            var(--warning) ${approvedEnd}% ${pendingEnd}%,
            var(--danger) ${pendingEnd}% ${rejectedEnd}%,
            var(--primary) ${rejectedEnd}% 100%
          )`,
        }
      : {};

  // ==========================================
  // FILTER TASKS
  // ==========================================

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tasks
      .filter((task) => {
        const status = getTaskStatus(task);
        const owner = userMap.get(task.userId);

        const matchesFilter = taskFilter === "all" || status === taskFilter;

        const matchesSearch =
          !query ||
          task.title?.toLowerCase().includes(query) ||
          task.description?.toLowerCase().includes(query) ||
          owner?.name?.toLowerCase().includes(query) ||
          owner?.email?.toLowerCase().includes(query);

        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => {
        const dateA = new Date(a.submittedAt || a.createdAt || 0);
        const dateB = new Date(b.submittedAt || b.createdAt || 0);

        return dateB - dateA;
      });
  }, [tasks, taskFilter, search, userMap]);

  // ==========================================
  // REGISTERED USERS
  // ==========================================

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return users.filter(
      (registeredUser) =>
        !query ||
        registeredUser.name?.toLowerCase().includes(query) ||
        registeredUser.email?.toLowerCase().includes(query),
    );
  }, [users, search]);

  function getUserStats(userId) {
    const userTasks = tasks.filter((task) => task.userId === userId);

    return {
      total: userTasks.length,
      pending: userTasks.filter(
        (task) => getTaskStatus(task) === "under-review",
      ).length,
      approved: userTasks.filter((task) => getTaskStatus(task) === "approved")
        .length,
      rejected: userTasks.filter((task) => getTaskStatus(task) === "rejected")
        .length,
    };
  }

  // ==========================================
  // RECENT TASKS
  // ==========================================

  const recentTasks = useMemo(
    () =>
      [...tasks]
        .sort(
          (a, b) =>
            new Date(b.updatedAt || b.createdAt || 0) -
            new Date(a.updatedAt || a.createdAt || 0),
        )
        .slice(0, 5),
    [tasks],
  );

  // ==========================================
  // ADMIN ACTIONS
  // ==========================================

  function handleApprove(task) {
    const confirmed = window.confirm(`Approve "${task.title}"?`);

    if (!confirmed) return;

    const success = approveTask(task.id);

    if (!success) {
      window.alert("Unable to approve this task.");
    }
  }

  function openRejectModal(task) {
    setRejectingTask(task);
    setReviewComment("");
    setRejectError("");
  }

  function closeRejectModal() {
    setRejectingTask(null);
    setReviewComment("");
    setRejectError("");
  }

  function handleRejectSubmit(event) {
    event.preventDefault();

    if (!reviewComment.trim()) {
      setRejectError("Please enter feedback for the user.");
      return;
    }

    const success = rejectTask(rejectingTask.id, reviewComment.trim());

    if (!success) {
      setRejectError("Unable to reject this task. Please try again.");
      return;
    }

    closeRejectModal();
  }

  function navigate(page) {
    setActivePage(page);
    setSearch("");
    setMobileMenuOpen(false);

    if (page === "submissions") {
      setTaskFilter("under-review");
    }
  }

  // ==========================================
  // SIDEBAR NAVIGATION
  // ==========================================

  const navigation = [
    {
      label: "Overview",
      value: "overview",
      icon: LayoutDashboard,
    },
    {
      label: "Task Submissions",
      value: "submissions",
      icon: ClipboardList,
      count: stats.pending,
    },
    {
      label: "Users",
      value: "users",
      icon: Users,
      count: stats.totalUsers,
    },
  ];

  const pageTitle = {
    overview: "Overview",
    submissions: "Task Submissions",
    users: "User Management",
  };

  const pageDescription = {
    overview: "Monitor activity and manage your workspace.",
    submissions: "Review, approve, and reject user submissions.",
    users: "View registered users and their task activity.",
  };

  const taskFilters = [
    { label: "All Tasks", value: "all" },
    { label: "Pending", value: "under-review" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
    { label: "In Progress", value: "in-progress" },
  ];

  const todayLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(new Date());

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="admin-app-shell">
      {/* MOBILE SIDEBAR BACKDROP */}
      {mobileMenuOpen && (
        <button
          type="button"
          className="admin-sidebar-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}

      {/* ======================================
          SIDEBAR
      ====================================== */}

      <aside
        className={`admin-sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}
      >
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <ClipboardList size={23} />
          </div>

          <div className="admin-brand-text">
            <strong>TaskFlow</strong>
            <span>ADMIN PANEL</span>
          </div>

          <button
            type="button"
            className="admin-mobile-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="admin-sidebar-section-label">WORKSPACE</div>

        <nav className="admin-sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.value;

            return (
              <button
                key={item.value}
                type="button"
                className={`admin-nav-item ${active ? "active" : ""}`}
                onClick={() => navigate(item.value)}
              >
                <Icon size={19} />

                <span>{item.label}</span>

                {item.count !== undefined && (
                  <span className="admin-nav-badge">{item.count}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-security-card">
            <div className="admin-security-icon">
              <ShieldCheck size={19} />
            </div>

            <div>
              <strong>Admin access</strong>
              <span>Administrator account</span>
            </div>
          </div>

          <div className="admin-sidebar-user">
            <div className="admin-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <div className="admin-sidebar-user-info">
              <strong>{user.name}</strong>
              <span>Administrator</span>
            </div>

            <button
              type="button"
              className="admin-sidebar-logout"
              onClick={onLogout}
              title="Log out"
              aria-label="Log out"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      {/* ======================================
          MAIN CONTENT
      ====================================== */}

      <div className="admin-main">
        {/* TOP BAR */}
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-menu-button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div className="admin-breadcrumb">
              <span>Workspace</span>
              <span className="breadcrumb-divider">/</span>
              <strong>{pageTitle[activePage]}</strong>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <div className="admin-top-search">
              <Search size={17} />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={
                  activePage === "users" ? "Search users..." : "Search tasks..."
                }
                aria-label="Search dashboard"
              />

              <kbd>⌘ K</kbd>
            </div>

            <button
              type="button"
              className="admin-top-icon-button"
              onClick={onToggleTheme}
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button
              type="button"
              className="admin-top-icon-button admin-notification-button"
              onClick={() => navigate("submissions")}
              title="View pending submissions"
              aria-label={`${stats.pending} pending submissions`}
            >
              <Bell size={19} />

              {stats.pending > 0 && <span className="notification-dot" />}
            </button>

            <div className="admin-top-profile">
              <div className="admin-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <strong>{user.name}</strong>
                <span>Admin</span>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="admin-content">
          {/* PAGE HEADING */}
          <div className="admin-page-heading">
            <div>
              <p className="admin-page-eyebrow">ADMINISTRATION</p>
              <h1>{pageTitle[activePage]}</h1>
              <p>{pageDescription[activePage]}</p>
            </div>

            <div className="admin-date-label">
              <CalendarDays size={17} />
              {todayLabel}
            </div>
          </div>

          {/* ==================================
              OVERVIEW
          ================================== */}

          {activePage === "overview" && (
            <>
              {/* KPI CARDS */}
              <section className="admin-kpi-grid">
                <article className="admin-kpi-card">
                  <div className="admin-kpi-top">
                    <div className="admin-kpi-icon icon-blue">
                      <Users size={20} />
                    </div>
                    <span className="admin-kpi-caption">USERS</span>
                  </div>

                  <strong>{stats.totalUsers}</strong>
                  <span className="admin-kpi-label">Registered Users</span>
                  <div className="admin-kpi-footer">
                    <span>Normal user accounts</span>
                  </div>
                </article>

                <article className="admin-kpi-card">
                  <div className="admin-kpi-top">
                    <div className="admin-kpi-icon icon-purple">
                      <FileText size={20} />
                    </div>
                    <span className="admin-kpi-caption">TASKS</span>
                  </div>

                  <strong>{stats.totalTasks}</strong>
                  <span className="admin-kpi-label">Total Tasks</span>
                  <div className="admin-kpi-footer">
                    <span>Across all registered users</span>
                  </div>
                </article>

                <article className="admin-kpi-card">
                  <div className="admin-kpi-top">
                    <div className="admin-kpi-icon icon-orange">
                      <Clock3 size={20} />
                    </div>
                    <span className="admin-kpi-caption">REVIEW</span>
                  </div>

                  <strong>{stats.pending}</strong>
                  <span className="admin-kpi-label">Pending Review</span>
                  <div className="admin-kpi-footer">
                    <span>Waiting for your decision</span>
                    {stats.pending > 0 && (
                      <span className="admin-kpi-live-dot" />
                    )}
                  </div>
                </article>

                <article className="admin-kpi-card">
                  <div className="admin-kpi-top">
                    <div className="admin-kpi-icon icon-green">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="admin-kpi-caption">APPROVED</span>
                  </div>

                  <strong>{stats.approved}</strong>
                  <span className="admin-kpi-label">Approved Tasks</span>
                  <div className="admin-kpi-footer">
                    <span>Successfully reviewed</span>
                  </div>
                </article>
              </section>

              {/* CHARTS */}
              <section className="admin-analytics-grid">
                {/* ACTIVITY CHART */}
                <article className="admin-panel admin-activity-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>Task Activity</h2>
                      <p>Task activity over the last seven days</p>
                    </div>

                    <span className="admin-panel-icon">
                      <Activity size={19} />
                    </span>
                  </div>

                  <div className="admin-activity-summary">
                    <strong>
                      {weeklyActivity.reduce((sum, day) => sum + day.count, 0)}
                    </strong>
                    <span>tasks recorded this week</span>
                  </div>

                  <div
                    className="admin-bar-chart"
                    aria-label="Task activity over the last seven days"
                  >
                    {weeklyActivity.map((day, index) => (
                      <div
                        className="admin-chart-column"
                        key={`${day.label}-${index}`}
                        title={`${day.date}: ${day.count} tasks`}
                      >
                        <div className="admin-chart-bar-area">
                          {day.count > 0 && (
                            <span className="admin-chart-value">
                              {day.count}
                            </span>
                          )}

                          <div
                            className={`admin-chart-bar ${
                              index === 6 ? "today" : ""
                            }`}
                            style={{
                              height: `${
                                day.count === 0
                                  ? 3
                                  : Math.max(
                                      12,
                                      (day.count / maximumActivity) * 100,
                                    )
                              }%`,
                            }}
                          />
                        </div>

                        <span className="admin-chart-day">{day.label}</span>
                      </div>
                    ))}
                  </div>
                </article>

                {/* STATUS DISTRIBUTION */}
                <article className="admin-panel admin-status-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>Task Distribution</h2>
                      <p>Current task status breakdown</p>
                    </div>

                    <span className="admin-panel-icon">
                      <Activity size={19} />
                    </span>
                  </div>

                  <div className="admin-donut-section">
                    <div className="admin-donut-chart" style={statusChartStyle}>
                      <div className="admin-donut-center">
                        <strong>{stats.totalTasks}</strong>
                        <span>Total Tasks</span>
                      </div>
                    </div>

                    <div className="admin-donut-legend">
                      {statusDistribution.map((item) => (
                        <div className="admin-legend-item" key={item.label}>
                          <span
                            className="admin-legend-dot"
                            style={{ background: item.color }}
                          />
                          <span>{item.label}</span>
                          <strong>{item.count}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </section>

              {/* LOWER DASHBOARD GRID */}
              <section className="admin-bottom-grid">
                {/* PENDING TASKS */}
                <article className="admin-panel admin-pending-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>Pending Submissions</h2>
                      <p>Tasks waiting for administrator review</p>
                    </div>

                    <button
                      type="button"
                      className="admin-text-link"
                      onClick={() => navigate("submissions")}
                    >
                      View all
                      <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <div className="admin-pending-list">
                    {tasks
                      .filter((task) => getTaskStatus(task) === "under-review")
                      .slice(0, 4)
                      .map((task) => {
                        const owner = userMap.get(task.userId);

                        return (
                          <div className="admin-pending-row" key={task.id}>
                            <div className="admin-task-file-icon">
                              <FileText size={18} />
                            </div>

                            <div className="admin-pending-info">
                              <strong>{task.title}</strong>
                              <span>
                                {owner?.name || "Previous local user"}
                                {" · "}
                                {task.category || "General"}
                              </span>
                            </div>

                            <button
                              type="button"
                              className="admin-review-link"
                              onClick={() => navigate("submissions")}
                            >
                              Review
                            </button>
                          </div>
                        );
                      })}

                    {stats.pending === 0 && (
                      <div className="admin-empty-state">
                        <CheckCircle2 size={30} />
                        <strong>You're all caught up!</strong>
                        <span>No pending tasks to review.</span>
                      </div>
                    )}
                  </div>
                </article>

                {/* RECENT ACTIVITY */}
                <article className="admin-panel admin-recent-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>Recent Task Activity</h2>
                      <p>Recently updated tasks</p>
                    </div>
                  </div>

                  <div className="admin-recent-list">
                    {recentTasks.map((task) => {
                      const status = getTaskStatus(task);
                      const owner = userMap.get(task.userId);

                      return (
                        <div className="admin-recent-row" key={task.id}>
                          <span
                            className={`admin-recent-marker marker-${status}`}
                          />

                          <div className="admin-recent-info">
                            <strong>{task.title}</strong>
                            <span>
                              {owner?.name || "Previous local user"}
                              {" · "}
                              {getStatusLabel(status)}
                            </span>
                          </div>

                          <time>
                            {safeDate(task.updatedAt || task.createdAt)}
                          </time>
                        </div>
                      );
                    })}

                    {recentTasks.length === 0 && (
                      <div className="admin-empty-state">
                        <FileText size={30} />
                        <strong>No activity yet</strong>
                        <span>New user tasks will appear here.</span>
                      </div>
                    )}
                  </div>
                </article>
              </section>
            </>
          )}

          {/* ==================================
              TASK SUBMISSIONS
          ================================== */}

          {activePage === "submissions" && (
            <section className="admin-panel admin-table-panel">
              <div className="admin-panel-heading">
                <div>
                  <h2>All Task Submissions</h2>
                  <p>Review and manage submissions from every user.</p>
                </div>

                <span className="admin-record-count">
                  {filteredTasks.length} records
                </span>
              </div>

              <div className="admin-filter-tabs">
                {[
                  { label: "All", value: "all" },
                  { label: "Pending", value: "under-review" },
                  { label: "Approved", value: "approved" },
                  { label: "Rejected", value: "rejected" },
                  { label: "In Progress", value: "in-progress" },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.value}
                    className={taskFilter === item.value ? "active" : ""}
                    onClick={() => setTaskFilter(item.value)}
                  >
                    {item.label}

                    {item.value === "under-review" && (
                      <span>{stats.pending}</span>
                    )}
                  </button>
                ))}
              </div>

              <div className="admin-table-scroll">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>TASK</th>
                      <th>SUBMITTED BY</th>
                      <th>DUE DATE</th>
                      <th>SUBMITTED</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredTasks.map((task) => {
                      const status = getTaskStatus(task);
                      const owner = userMap.get(task.userId);
                      const pending = status === "under-review";

                      return (
                        <tr key={task.id}>
                          <td>
                            <div className="admin-table-task">
                              <div className="admin-table-file">
                                <FileText size={17} />
                              </div>

                              <div>
                                <strong>{task.title}</strong>
                                <span>
                                  {task.category || "General"}
                                  {task.attachments?.length > 0 &&
                                    ` · ${task.attachments.length} attachment(s)`}
                                </span>
                              </div>
                            </div>
                          </td>

                          <td>
                            <div className="admin-table-user">
                              <div className="admin-avatar small">
                                {(owner?.name || "U").charAt(0).toUpperCase()}
                              </div>

                              <div>
                                <strong>
                                  {owner?.name || "Previous local user"}
                                </strong>
                                <span>
                                  {owner?.email || "Legacy task account"}
                                </span>
                              </div>
                            </div>
                          </td>

                          <td>{safeDate(task.dueDate)}</td>
                          <td>{safeDate(task.submittedAt)}</td>

                          <td>
                            <span
                              className={`admin-status-badge status-${status}`}
                            >
                              {getStatusLabel(status)}
                            </span>
                          </td>

                          <td>
                            {pending ? (
                              <div className="admin-row-actions">
                                <button
                                  type="button"
                                  className="admin-row-reject"
                                  onClick={() => openRejectModal(task)}
                                  title="Reject task"
                                  aria-label={`Reject ${task.title}`}
                                >
                                  <X size={16} />
                                </button>

                                <button
                                  type="button"
                                  className="admin-row-approve"
                                  onClick={() => handleApprove(task)}
                                  title="Approve task"
                                  aria-label={`Approve ${task.title}`}
                                >
                                  <Check size={16} />
                                </button>
                              </div>
                            ) : (
                              <span className="admin-no-action">—</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {filteredTasks.length === 0 && (
                  <div className="admin-empty-state">
                    <FileText size={32} />
                    <strong>No tasks found</strong>
                    <span>Change the filters or search for another task.</span>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* ==================================
              USERS
          ================================== */}

          {activePage === "users" && (
            <section className="admin-panel admin-table-panel">
              <div className="admin-panel-heading">
                <div>
                  <h2>Registered Users</h2>
                  <p>Account directory and task performance overview.</p>
                </div>

                <span className="admin-record-count">
                  {filteredUsers.length} users
                </span>
              </div>

              <div className="admin-table-scroll">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>USER</th>
                      <th>JOINED</th>
                      <th>TOTAL TASKS</th>
                      <th>PENDING</th>
                      <th>APPROVED</th>
                      <th>REJECTED</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((registeredUser) => {
                      const userStats = getUserStats(registeredUser.id);

                      return (
                        <tr key={registeredUser.id}>
                          <td>
                            <div className="admin-table-user">
                              <div className="admin-avatar">
                                {registeredUser.name.charAt(0).toUpperCase()}
                              </div>

                              <div>
                                <strong>{registeredUser.name}</strong>
                                <span>{registeredUser.email}</span>
                              </div>
                            </div>
                          </td>

                          <td>{safeDate(registeredUser.createdAt)}</td>
                          <td>{userStats.total}</td>
                          <td>
                            <span className="admin-number pending">
                              {userStats.pending}
                            </span>
                          </td>
                          <td>
                            <span className="admin-number approved">
                              {userStats.approved}
                            </span>
                          </td>
                          <td>
                            <span className="admin-number rejected">
                              {userStats.rejected}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {filteredUsers.length === 0 && (
                  <div className="admin-empty-state">
                    <Users size={32} />
                    <strong>No users found</strong>
                    <span>Try another search.</span>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* FOOTER */}
          <footer className="admin-footer">
            <span>TaskFlow Admin Console</span>
            <span>Secure workspace · Admin view</span>
          </footer>
        </main>
      </div>

      {/* ======================================
          REJECTION MODAL
      ====================================== */}

      {rejectingTask && (
        <div
          className="admin-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeRejectModal();
            }
          }}
        >
          <section
            className="admin-reject-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-reject-title"
          >
            <div className="admin-modal-top">
              <div className="admin-modal-icon">
                <MessageSquare size={21} />
              </div>

              <button
                type="button"
                className="admin-modal-close"
                onClick={closeRejectModal}
                aria-label="Close dialog"
              >
                <X size={19} />
              </button>
            </div>

            <h2 id="admin-reject-title">Reject task submission</h2>

            <p>
              Provide constructive feedback for{" "}
              <strong>{rejectingTask.title}</strong>. The user will be able to
              edit and resubmit this task.
            </p>

            <form onSubmit={handleRejectSubmit}>
              <label htmlFor="admin-review-comment">Review feedback</label>

              <textarea
                id="admin-review-comment"
                rows={5}
                maxLength={500}
                value={reviewComment}
                onChange={(event) => setReviewComment(event.target.value)}
                placeholder="Explain what needs to be corrected..."
                required
                autoFocus
              />

              <div className="admin-comment-footer">
                {rejectError && <span role="alert">{rejectError}</span>}

                <small>{reviewComment.length}/500</small>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-modal-cancel"
                  onClick={closeRejectModal}
                >
                  Cancel
                </button>

                <button type="submit" className="admin-modal-confirm">
                  <X size={16} />
                  Reject submission
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
