import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Warehouse,
  Store,
  LogOut,
  X,
} from "lucide-react";

import { useAdmin } from "../../context/AdminContext";

export default function AdminSidebar({ isOpen = false, onClose }) {
  const { logout } = useAdmin();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: "Overview",
      path: "/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Products",
      path: "/admin/products",
      icon: Package,
    },
    {
      label: "Orders",
      path: "/admin/orders",
      icon: ShoppingBag,
    },
    {
      label: "Inventory",
      path: "/admin/inventory",
      icon: Warehouse,
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <>
      {isOpen && <div className="admin-sidebar-overlay" onClick={onClose} />}

      <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
        {/* BRAND */}
        <div className="admin-sidebar-top">
          <NavLink to="/admin" className="admin-brand" onClick={onClose}>
            <span className="admin-brand-icon">N</span>

            <span className="admin-brand-name">
              NOVA<span className="admin-brand-accent">.</span>
              <small>ADMIN PANEL</small>
            </span>
          </NavLink>

          <button
            type="button"
            className="admin-mobile-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        {/* NAVIGATION */}
        <div className="admin-sidebar-section">
          <p className="admin-menu-label">MAIN MENU</p>

          <nav className="admin-navigation">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/admin"}
                  className={({ isActive }) =>
                    `admin-nav-link ${isActive ? "active" : ""}`
                  }
                  onClick={onClose}
                >
                  <Icon size={19} strokeWidth={1.9} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* BOTTOM ACTIONS */}
        <div className="admin-sidebar-bottom">
          <NavLink to="/" className="admin-store-link" onClick={onClose}>
            <Store size={19} />
            <span>View Store</span>
          </NavLink>

          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>

          {/* ADMIN PROFILE */}
          <div className="admin-sidebar-footer">
            <span className="admin-avatar">A</span>

            <div className="admin-profile-info">
              <strong>Administrator</strong>
              <small>admin@novamarket.com</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
