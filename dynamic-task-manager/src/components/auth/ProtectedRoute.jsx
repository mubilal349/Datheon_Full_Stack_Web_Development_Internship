import { useAuth } from "../../Context/AuthContext";
export default function ProtectedRoute({
  children,
  allowedRoles = ["user", "admin"],
  fallback = null,
}) {
  const { user, isAuthenticated } = useAuth();

  // Check authentication
  if (!isAuthenticated || !user) {
    return fallback;
  }

  // Check user role
  if (!allowedRoles.includes(user.role)) {
    return fallback;
  }

  // Allow authorized access
  return children;
}
