import { useMemo, useState } from "react";

import {
  Activity,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  LayoutDashboard,
  LogOut,
  Search,
  ShieldCheck,
  Users,
  X,
  XCircle,
  Paperclip,
  CalendarDays,
  MessageSquare,
} from "lucide-react";

import Header from "../layout/Header";
import DashboardLayout from "../layout/DashboardLayout";
import BackToTop from "../BackToTop";

import useTasks from "../../hooks/useTasks";

import { getUsers } from "../../utils/authStorage";
import { formatDate } from "../../utils/dateUtils";

import "./admin.css";

// ==========================================
// HELPER FUNCTIONS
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

  // Dashboard navigation
  const [activePage, setActivePage] = useState("overview");

  // Task filters
  const [filter, setFilter] = useState("under-review");
  const [search, setSearch] = useState("");

  // Rejection modal
  const [rejectingTask, setRejectingTask] = useState(null);
  const [reviewComment, setReviewComment] = useState("");
  const [rejectError, setRejectError] = useState("");

  // Registered users
  const users = useMemo(() => getUsers(), []);

  const usersMap = useMemo(
    () =>
      new Map(
        users.map((registeredUser) => [registeredUser.id, registeredUser]),
      ),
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
      total: tasks.length,
      pending,
      approved,
      rejected,
      inProgress,
      totalUsers: users.length,
    };
  }, [tasks, users]);

  // ==========================================
  // TASK SEARCH AND FILTER
  // ==========================================

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tasks.filter((task) => {
      const status = getTaskStatus(task);
      const owner = usersMap.get(task.userId);

      const matchesFilter = filter === "all" || status === filter;

      const matchesSearch =
        !query ||
        task.title?.toLowerCase().includes(query) ||
        task.description?.toLowerCase().includes(query) ||
        owner?.name?.toLowerCase().includes(query) ||
        owner?.email?.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search, usersMap]);

  // ==========================================
  // USER SEARCH
  // ==========================================

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return users.filter((registeredUser) => {
      return (
        !query ||
        registeredUser.name.toLowerCase().includes(query) ||
        registeredUser.email.toLowerCase().includes(query)
      );
    });
  }, [users, search]);

  // ==========================================
  // USER TASK STATISTICS
  // ==========================================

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
  // APPROVE TASK
  // ==========================================

  function handleApprove(task) {
    const confirmed = window.confirm(
      `Are you sure you want to approve "${task.title}"?`,
    );

    if (!confirmed) return;

    const success = approveTask(task.id);

    if (!success) {
      window.alert("Unable to approve this task. Please try again.");
    }
  }

  // ==========================================
  // OPEN REJECTION MODAL
  // ==========================================

  function openRejectModal(task) {
    setRejectingTask(task);
    setReviewComment("");
    setRejectError("");
  }

  // ==========================================
  // REJECT TASK
  // ==========================================

  function handleRejectSubmit(event) {
    event.preventDefault();
    setRejectError("");

    if (!reviewComment.trim()) {
      setRejectError("Please provide feedback for the user.");
      return;
    }

    const success = rejectTask(rejectingTask.id, reviewComment);

    if (!success) {
      setRejectError("Unable to reject this task. Please try again.");
      return;
    }

    setRejectingTask(null);
    setReviewComment("");
  }

  function closeRejectModal() {
    setRejectingTask(null);
    setReviewComment("");
    setRejectError("");
  }

  // ==========================================
  // NAVIGATION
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
      icon: FileText,
      count: stats.pending,
    },
    {
      label: "Registered Users",
      value: "users",
      icon: Users,
      count: stats.totalUsers,
    },
  ];

  const taskFilters = [
    { label: "All Tasks", value: "all" },
    { label: "Pending Review", value: "under-review" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
    { label: "In Progress", value: "in-progress" },
  ];

  return (
    <>
      <Header theme={theme} onToggleTheme={onToggleTheme} />

      <DashboardLayout>
        <div className="admin-dashboard">
          {/* ==================================
              ADMIN TOP HEADER
          ================================== */}

          <section className="admin-welcome">
            <div>
              <div className="admin-eyebrow">
                <ShieldCheck size={15} />
                ADMINISTRATION PANEL
              </div>

              <h1>Welcome back, {user.name.split(" ")[0]}</h1>

              <p>
                Manage users, review task submissions, and monitor productivity.
              </p>
            </div>

            <div className="admin-welcome-actions">
              <div className="admin-profile">
                <div className="admin-profile-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <strong>{user.name}</strong>
                  <span>Administrator</span>
                </div>
              </div>

              <button
                type="button"
                className="admin-logout-button"
                onClick={onLogout}
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          </section>

          {/* ==================================
              ADMIN NAVIGATION
          ================================== */}

          <nav className="admin-navigation">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  type="button"
                  key={item.value}
                  className={activePage === item.value ? "active" : ""}
                  onClick={() => {
                    setActivePage(item.value);
                    setSearch("");

                    if (item.value === "submissions") {
                      setFilter("under-review");
                    }

                    if (item.value === "overview") {
                      setFilter("under-review");
                    }
                  }}
                >
                  <Icon size={18} />

                  <span>{item.label}</span>

                  {item.count !== undefined && (
                    <span className="admin-nav-count">{item.count}</span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* ==================================
              OVERVIEW PAGE
          ================================== */}

          {activePage === "overview" && (
            <section className="admin-page-content">
              <div className="admin-section-heading">
                <div>
                  <h2>Dashboard Overview</h2>
                  <p>Here's what's happening in TaskFlow.</p>
                </div>
              </div>

              {/* Statistics */}
              <div className="admin-stats-grid">
                <article className="admin-stat-card">
                  <div className="admin-stat-icon blue">
                    <FileText size={21} />
                  </div>

                  <span>Total Tasks</span>
                  <strong>{stats.total}</strong>
                  <small>Across all users</small>
                </article>

                <article className="admin-stat-card">
                  <div className="admin-stat-icon orange">
                    <Clock size={21} />
                  </div>

                  <span>Pending Review</span>
                  <strong>{stats.pending}</strong>
                  <small>Awaiting your decision</small>
                </article>

                <article className="admin-stat-card">
                  <div className="admin-stat-icon green">
                    <CheckCircle2 size={21} />
                  </div>

                  <span>Approved Tasks</span>
                  <strong>{stats.approved}</strong>
                  <small>Successfully approved</small>
                </article>

                <article className="admin-stat-card">
                  <div className="admin-stat-icon red">
                    <XCircle size={21} />
                  </div>

                  <span>Rejected Tasks</span>
                  <strong>{stats.rejected}</strong>
                  <small>Require improvement</small>
                </article>

                <article className="admin-stat-card">
                  <div className="admin-stat-icon purple">
                    <Users size={21} />
                  </div>

                  <span>Registered Users</span>
                  <strong>{stats.totalUsers}</strong>
                  <small>Normal user accounts</small>
                </article>

                <article className="admin-stat-card">
                  <div className="admin-stat-icon teal">
                    <Activity size={21} />
                  </div>

                  <span>In Progress</span>
                  <strong>{stats.inProgress}</strong>
                  <small>Not yet submitted</small>
                </article>
              </div>

              {/* Recent Pending Submissions */}
              <section className="admin-content-card">
                <div className="admin-card-heading">
                  <div>
                    <h3>Pending Submissions</h3>
                    <p>Tasks that need your attention.</p>
                  </div>

                  <button
                    type="button"
                    className="admin-view-all"
                    onClick={() => {
                      setActivePage("submissions");
                      setFilter("under-review");
                      setSearch("");
                    }}
                  >
                    View all
                  </button>
                </div>

                <div className="admin-recent-list">
                  {tasks
                    .filter((task) => getTaskStatus(task) === "under-review")
                    .slice(0, 5)
                    .map((task) => (
                      <div className="admin-recent-item" key={task.id}>
                        <div className="admin-recent-icon">
                          <FileText size={19} />
                        </div>

                        <div className="admin-recent-details">
                          <strong>{task.title}</strong>

                          <span>
                            {usersMap.get(task.userId)?.name ||
                              "Previous local user"}
                            {" · "}
                            {task.category || "General"}
                          </span>
                        </div>

                        <span className="admin-status status-under-review">
                          Pending
                        </span>
                      </div>
                    ))}

                  {stats.pending === 0 && (
                    <div className="admin-empty-state">
                      <CheckCircle2 size={35} />
                      <h3>All caught up!</h3>
                      <p>There are no pending submissions right now.</p>
                    </div>
                  )}
                </div>
              </section>
            </section>
          )}

          {/* ==================================
              TASK SUBMISSIONS PAGE
          ================================== */}

          {activePage === "submissions" && (
            <section className="admin-page-content">
              <div className="admin-section-heading">
                <div>
                  <h2>Task Submissions</h2>
                  <p>Review and manage submissions from all users.</p>
                </div>

                <span className="admin-total-label">
                  {filteredTasks.length} tasks
                </span>
              </div>

              {/* Search */}
              <div className="admin-toolbar">
                <div className="admin-search">
                  <Search size={18} />

                  <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search task title or user..."
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="admin-filter-list">
                {taskFilters.map((item) => (
                  <button
                    type="button"
                    key={item.value}
                    className={filter === item.value ? "active" : ""}
                    onClick={() => setFilter(item.value)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Task Cards */}
              <div className="admin-review-list">
                {filteredTasks.length === 0 ? (
                  <div className="admin-empty-state">
                    <FileText size={35} />
                    <h3>No tasks found</h3>
                    <p>Try changing your search or filter.</p>
                  </div>
                ) : (
                  filteredTasks.map((task) => {
                    const status = getTaskStatus(task);
                    const owner = usersMap.get(task.userId);
                    const pending = status === "under-review";

                    return (
                      <article className="admin-review-card" key={task.id}>
                        <div className="admin-review-card-top">
                          <div className="admin-review-title">
                            <h3>{task.title}</h3>

                            <span className={`admin-status status-${status}`}>
                              {getStatusLabel(status)}
                            </span>
                          </div>

                          <span className="admin-category">
                            {task.category || "General"}
                          </span>
                        </div>

                        {/* User Information */}
                        <div className="admin-task-owner">
                          <div className="admin-user-avatar">
                            {(owner?.name || "U").charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <strong>
                              {owner?.name || "Previous local user"}
                            </strong>

                            <span>{owner?.email || "Legacy task account"}</span>
                          </div>
                        </div>

                        {/* Description */}
                        {task.description && (
                          <p className="admin-task-description">
                            {task.description}
                          </p>
                        )}

                        {/* Dates */}
                        <div className="admin-task-meta">
                          <span>
                            <CalendarDays size={14} />
                            Due: {formatDate(task.dueDate)}
                          </span>

                          {task.submittedAt && (
                            <span>
                              <Clock size={14} />
                              Submitted: {formatDate(task.submittedAt)}
                            </span>
                          )}
                        </div>

                        {/* Attachments */}
                        {task.attachments?.length > 0 && (
                          <div className="admin-attachments">
                            <div className="admin-attachment-heading">
                              <Paperclip size={15} />
                              Attachments ({task.attachments.length})
                            </div>

                            <div className="admin-attachment-list">
                              {task.attachments.map((file, index) => (
                                <a
                                  key={file.id || index}
                                  href={file.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <FileText size={15} />
                                  <span>{file.name || "Open attachment"}</span>
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Previous Feedback */}
                        {status === "rejected" && task.reviewComment && (
                          <div className="admin-feedback">
                            <strong>Previous review feedback</strong>
                            <p>{task.reviewComment}</p>
                          </div>
                        )}

                        {/* Review Actions */}
                        {pending && (
                          <div className="admin-review-actions">
                            <button
                              type="button"
                              className="admin-reject-button"
                              onClick={() => openRejectModal(task)}
                            >
                              <X size={17} />
                              Reject
                            </button>

                            <button
                              type="button"
                              className="admin-approve-button"
                              onClick={() => handleApprove(task)}
                            >
                              <Check size={17} />
                              Approve Task
                            </button>
                          </div>
                        )}

                        {!pending && (
                          <div className="admin-reviewed-label">
                            {status === "approved" ? (
                              <>
                                <CheckCircle2 size={15} />
                                Task approved
                              </>
                            ) : status === "rejected" ? (
                              <>
                                <XCircle size={15} />
                                Task rejected
                              </>
                            ) : (
                              <>
                                <Activity size={15} />
                                Waiting for user submission
                              </>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          )}

          {/* ==================================
              REGISTERED USERS PAGE
          ================================== */}

          {activePage === "users" && (
            <section className="admin-page-content">
              <div className="admin-section-heading">
                <div>
                  <h2>Registered Users</h2>
                  <p>View registered accounts and their task activity.</p>
                </div>

                <span className="admin-total-label">
                  {filteredUsers.length} users
                </span>
              </div>

              {/* Search Users */}
              <div className="admin-toolbar">
                <div className="admin-search">
                  <Search size={18} />

                  <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search users by name or email..."
                  />
                </div>
              </div>

              {/* Users Table */}
              <div className="admin-users-table-wrapper">
                {filteredUsers.length === 0 ? (
                  <div className="admin-empty-state">
                    <Users size={35} />
                    <h3>No registered users found</h3>
                    <p>Registered accounts will appear here.</p>
                  </div>
                ) : (
                  <table className="admin-users-table">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Total Tasks</th>
                        <th>Pending</th>
                        <th>Approved</th>
                        <th>Rejected</th>
                        <th>Joined</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredUsers.map((registeredUser) => {
                        const userStats = getUserStats(registeredUser.id);

                        return (
                          <tr key={registeredUser.id}>
                            <td>
                              <div className="admin-table-user">
                                <div className="admin-user-avatar">
                                  {registeredUser.name.charAt(0).toUpperCase()}
                                </div>

                                <div>
                                  <strong>{registeredUser.name}</strong>
                                  <span>{registeredUser.email}</span>
                                </div>
                              </div>
                            </td>

                            <td>{userStats.total}</td>
                            <td>
                              <span className="table-count pending">
                                {userStats.pending}
                              </span>
                            </td>
                            <td>
                              <span className="table-count approved">
                                {userStats.approved}
                              </span>
                            </td>
                            <td>
                              <span className="table-count rejected">
                                {userStats.rejected}
                              </span>
                            </td>
                            <td>
                              {registeredUser.createdAt
                                ? formatDate(registeredUser.createdAt)
                                : "—"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </section>
          )}

          {/* ==================================
              FOOTER
          ================================== */}

          <footer className="app-footer">
            TaskFlow Administration
            <span>·</span>
            Admin Control Panel
          </footer>
        </div>
      </DashboardLayout>

      <BackToTop />

      {/* ==================================
          REJECTION MODAL
      ================================== */}

      {rejectingTask && (
        <div
          className="admin-modal-overlay"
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
            aria-labelledby="reject-modal-title"
          >
            <div className="admin-modal-heading">
              <div className="admin-modal-icon">
                <MessageSquare size={22} />
              </div>

              <button
                type="button"
                className="admin-modal-close"
                onClick={closeRejectModal}
                aria-label="Close rejection dialog"
              >
                <X size={20} />
              </button>
            </div>

            <h2 id="reject-modal-title">Reject Task Submission</h2>

            <p>
              You are rejecting: <strong>{rejectingTask.title}</strong>
            </p>

            <form onSubmit={handleRejectSubmit}>
              <label htmlFor="admin-review-comment">
                Feedback for the user
              </label>

              <textarea
                id="admin-review-comment"
                value={reviewComment}
                onChange={(event) => setReviewComment(event.target.value)}
                placeholder="Explain what needs improvement..."
                rows={5}
                maxLength={500}
                required
                autoFocus
              />

              <div className="admin-comment-counter">
                {reviewComment.length}/500
              </div>

              {rejectError && (
                <p className="admin-modal-error" role="alert">
                  {rejectError}
                </p>
              )}

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-cancel-button"
                  onClick={closeRejectModal}
                >
                  Cancel
                </button>

                <button type="submit" className="admin-confirm-reject-button">
                  <X size={16} />
                  Reject Submission
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
