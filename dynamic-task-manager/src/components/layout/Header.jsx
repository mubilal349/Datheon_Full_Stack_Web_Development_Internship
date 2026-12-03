import { CheckSquare, Cloud, ShieldCheck } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        {/* Brand */}
        <a href="/" className="brand" aria-label="TaskFlow home">
          <span className="brand-icon">
            <CheckSquare size={22} strokeWidth={2.5} />
          </span>

          <span className="brand-name">
            TaskFlow<span className="brand-dot">.</span>
          </span>
        </a>

        {/* Header Actions */}
        <div className="header-actions">
          <div
            className="storage-status"
            title="Your tasks are saved in this browser"
          >
            <span className="status-dot" />

            <Cloud size={16} />

            <span>Saved on this device</span>

            <ShieldCheck size={14} className="storage-shield" />
          </div>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
