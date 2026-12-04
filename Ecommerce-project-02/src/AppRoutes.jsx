import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import { AdminProvider } from "./context/AdminContext";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AdminProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />

          {/* These sections will be implemented in the next parts. */}
          <Route
            path="/admin/products"
            element={<Navigate to="/admin" replace />}
          />
          <Route
            path="/admin/orders"
            element={<Navigate to="/admin" replace />}
          />
          <Route
            path="/admin/inventory"
            element={<Navigate to="/admin" replace />}
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AdminProvider>
    </BrowserRouter>
  );
}
