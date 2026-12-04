import { Menu, Bell, Search, Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function AdminHeader({ onMenuClick }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button
          type="button"
          className="admin-menu-button"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={23} />
        </button>

        <div className="admin-header-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search dashboard..."
            aria-label="Search dashboard"
          />
        </div>
      </div>

      <div className="admin-header-right">
        <button
          type="button"
          className="admin-theme-toggle"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Light mode" : "Dark mode"}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button
          type="button"
          className="admin-notification-button"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span />
        </button>

        <div className="admin-header-profile">
          <span className="admin-avatar">A</span>

          <div>
            <strong>Admin</strong>
            <small>Super Admin</small>
          </div>
        </div>
      </div>
    </header>
  );
}
