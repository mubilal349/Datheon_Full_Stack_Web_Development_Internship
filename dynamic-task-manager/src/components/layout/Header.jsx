import { CheckSquare, Cloud } from "lucide-react";

export default function Header() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a href="/" className="brand">
          <span className="brand-icon">
            <CheckSquare size={22} />
          </span>

          <span>
            TaskFlow<span className="brand-dot">.</span>
          </span>
        </a>

        <div className="storage-status">
          <span className="status-dot" />
          <Cloud size={16} />
          <span>Saved on this device</span>
        </div>
      </div>
    </header>
  );
}
