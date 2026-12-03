const USERS_KEY = "taskflow.users.v1";
const SESSION_KEY = "taskflow.session.v1";

// Predefined administrator account.
// The password is checked by AuthContext, not stored here.
export const ADMIN_ACCOUNT = {
  id: "admin-001",
  name: "TaskFlow Admin",
  email: "admin@taskflow.com",
  role: "admin",
};

// Load registered users
export function getUsers() {
  try {
    const storedUsers = localStorage.getItem(USERS_KEY);

    if (!storedUsers) return [];

    const users = JSON.parse(storedUsers);

    if (!Array.isArray(users)) return [];

    return users.filter(
      (user) =>
        user &&
        typeof user.id === "string" &&
        typeof user.name === "string" &&
        typeof user.email === "string" &&
        typeof user.passwordHash === "string" &&
        typeof user.passwordSalt === "string" &&
        user.role === "user",
    );
  } catch (error) {
    console.error("Unable to load registered users:", error);
    return [];
  }
}

// Save registered users
export function saveUsers(users) {
  try {
    if (!Array.isArray(users)) return false;

    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  } catch (error) {
    console.error("Unable to save registered users:", error);
    return false;
  }
}

// Load the current login session
export function getSession() {
  try {
    const storedSession = localStorage.getItem(SESSION_KEY);

    if (!storedSession) return null;

    const session = JSON.parse(storedSession);

    if (
      !session ||
      typeof session.id !== "string" ||
      typeof session.name !== "string" ||
      typeof session.email !== "string" ||
      !["user", "admin"].includes(session.role)
    ) {
      return null;
    }

    return {
      id: session.id,
      name: session.name,
      email: session.email,
      role: session.role,
    };
  } catch (error) {
    console.error("Unable to load login session:", error);
    return null;
  }
}

// Save a password-free login session
export function saveSession(user) {
  try {
    const session = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return true;
  } catch (error) {
    console.error("Unable to save login session:", error);
    return false;
  }
}

// Log out the current user
export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
    return true;
  } catch (error) {
    console.error("Unable to clear login session:", error);
    return false;
  }
}
