import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import {
  ADMIN_ACCOUNT,
  getUsers,
  saveUsers,
  getSession,
  saveSession,
  clearSession,
} from "../utils/authStorage";

const AuthContext = createContext(null);

const ADMIN_PASSWORD = "Admin@123";
const ADMIN_SALT = "taskflow-admin-demo-salt-v1";
const PASSWORD_ITERATIONS = 120000;

// Generate a password hash using PBKDF2
async function derivePasswordHash(password, salt) {
  if (!globalThis.crypto?.subtle) {
    throw new Error(
      "Secure password hashing is unavailable. Run the app on localhost or HTTPS.",
    );
  }

  const encoder = new TextEncoder();

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: encoder.encode(salt),
      iterations: PASSWORD_ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    256,
  );

  return Array.from(new Uint8Array(derivedBits))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Generate a random salt for each registered account
function generateSalt() {
  const randomBytes = crypto.getRandomValues(new Uint8Array(16));

  return Array.from(randomBytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Check whether an email is valid
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSession);

  // Register a normal user
  const register = useCallback(async ({ name, email, password }) => {
    try {
      const cleanName = name?.trim();
      const cleanEmail = email?.trim().toLowerCase();

      if (!cleanName || !cleanEmail || !password) {
        return {
          success: false,
          message: "Please fill in all fields.",
        };
      }

      if (!isValidEmail(cleanEmail)) {
        return {
          success: false,
          message: "Please enter a valid email address.",
        };
      }

      if (password.length < 8) {
        return {
          success: false,
          message: "Password must contain at least 8 characters.",
        };
      }

      // Never allow public registration as an administrator
      if (cleanEmail === ADMIN_ACCOUNT.email.toLowerCase()) {
        return {
          success: false,
          message: "This email address cannot be registered.",
        };
      }

      const users = getUsers();

      const emailExists = users.some(
        (existingUser) => existingUser.email.toLowerCase() === cleanEmail,
      );

      if (emailExists) {
        return {
          success: false,
          message: "An account with this email already exists.",
        };
      }

      const passwordSalt = generateSalt();

      const passwordHash = await derivePasswordHash(password, passwordSalt);

      const newUser = {
        id: crypto.randomUUID(),
        name: cleanName,
        email: cleanEmail,
        passwordHash,
        passwordSalt,
        role: "user",
        createdAt: new Date().toISOString(),
      };

      const updatedUsers = [...users, newUser];

      if (!saveUsers(updatedUsers)) {
        return {
          success: false,
          message: "Unable to create your account. Please try again.",
        };
      }

      const sessionUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      };

      if (!saveSession(sessionUser)) {
        return {
          success: false,
          message: "Account created, but login could not be saved.",
        };
      }

      setUser(sessionUser);

      return {
        success: true,
        user: sessionUser,
        message: "Account created successfully.",
      };
    } catch (error) {
      console.error("Registration error:", error);

      return {
        success: false,
        message: error.message || "Registration failed.",
      };
    }
  }, []);

  // Login for both normal users and the predefined admin
  const login = useCallback(async ({ email, password }) => {
    try {
      const cleanEmail = email?.trim().toLowerCase();

      if (!cleanEmail || !password) {
        return {
          success: false,
          message: "Please enter your email and password.",
        };
      }

      // Check predefined administrator account
      if (cleanEmail === ADMIN_ACCOUNT.email.toLowerCase()) {
        const enteredHash = await derivePasswordHash(password, ADMIN_SALT);

        const adminHash = await derivePasswordHash(ADMIN_PASSWORD, ADMIN_SALT);

        if (enteredHash !== adminHash) {
          return {
            success: false,
            message: "Incorrect email or password.",
          };
        }

        const adminUser = {
          id: ADMIN_ACCOUNT.id,
          name: ADMIN_ACCOUNT.name,
          email: ADMIN_ACCOUNT.email,
          role: "admin",
        };

        if (!saveSession(adminUser)) {
          return {
            success: false,
            message: "Unable to save your login session.",
          };
        }

        setUser(adminUser);

        return {
          success: true,
          user: adminUser,
          message: "Admin login successful.",
        };
      }

      // Check registered normal users
      const users = getUsers();

      const existingUser = users.find(
        (registeredUser) => registeredUser.email.toLowerCase() === cleanEmail,
      );

      if (!existingUser) {
        return {
          success: false,
          message: "Incorrect email or password.",
        };
      }

      const enteredHash = await derivePasswordHash(
        password,
        existingUser.passwordSalt,
      );

      if (enteredHash !== existingUser.passwordHash) {
        return {
          success: false,
          message: "Incorrect email or password.",
        };
      }

      const sessionUser = {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        role: "user",
      };

      if (!saveSession(sessionUser)) {
        return {
          success: false,
          message: "Unable to save your login session.",
        };
      }

      setUser(sessionUser);

      return {
        success: true,
        user: sessionUser,
        message: "Login successful.",
      };
    } catch (error) {
      console.error("Login error:", error);

      return {
        success: false,
        message: error.message || "Login failed.",
      };
    }
  }, []);

  // Logout
  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === "admin",
      register,
      login,
      logout,
    }),
    [user, register, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
