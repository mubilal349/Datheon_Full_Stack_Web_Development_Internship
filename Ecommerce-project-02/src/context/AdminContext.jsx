import { createContext, useContext, useState } from "react";

const AdminContext = createContext(null);

const ADMIN_EMAIL = "admin@novamarket.com";
const ADMIN_PASSWORD = "Nova@123";

export function AdminProvider({ children }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return sessionStorage.getItem("nova-admin-session") === "active";
  });

  function login(email, password) {
    if (
      email.trim().toLowerCase() === ADMIN_EMAIL &&
      password === ADMIN_PASSWORD
    ) {
      sessionStorage.setItem("nova-admin-session", "active");
      setIsAdminLoggedIn(true);
      return { success: true };
    }

    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  function logout() {
    sessionStorage.removeItem("nova-admin-session");
    setIsAdminLoggedIn(false);
  }

  return (
    <AdminContext.Provider value={{ isAdminLoggedIn, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);

  if (!context) {
    throw new Error("useAdmin must be used inside AdminProvider");
  }

  return context;
}
