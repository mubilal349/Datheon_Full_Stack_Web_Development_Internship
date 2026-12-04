import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  Sun,
  Moon,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAdmin } from "../context/AdminContext";

export default function AdminLogin() {
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { login, isAdminLoggedIn } = useAdmin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAdminLoggedIn) {
      navigate("/admin", { replace: true });
    }
  }, [isAdminLoggedIn, navigate]);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const result = login(email, password);

    if (result.success) {
      navigate("/admin", { replace: true });
    } else {
      setError(result.message);
    }
  }

  return (
    <main className="admin-login-page">
      <button
        type="button"
        className="admin-login-theme-toggle"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        {isDark ? <Sun size={21} /> : <Moon size={21} />}
        <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
      </button>
      <section className="admin-login-card">
        <a href="/" className="admin-login-brand">
          <span className="admin-brand-mark">N</span>
          <span>
            NOVA<span className="logo-accent">.</span>
          </span>
        </a>

        <div className="admin-login-icon">
          <ShieldCheck size={27} />
        </div>

        <p className="admin-eyebrow">ADMINISTRATION</p>
        <h1>Welcome back</h1>
        <p className="admin-login-description">
          Sign in to manage your NOVA MARKET store.
        </p>

        <form onSubmit={handleSubmit} className="admin-login-form">
          <label htmlFor="admin-email">Email address</label>
          <div className="admin-input-wrapper">
            <Mail size={18} />
            <input
              id="admin-email"
              type="email"
              placeholder="admin@novamarket.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <label htmlFor="admin-password">Password</label>
          <div className="admin-input-wrapper">
            <LockKeyhole size={18} />
            <input
              id="admin-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error && <p className="admin-login-error">{error}</p>}

          <button type="submit" className="admin-login-button">
            Sign In to Dashboard
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="admin-demo-credentials">
          <strong>Demo credentials</strong>
          <span>Email: admin@novamarket.com</span>
          <span>Password: Nova@123</span>
        </div>

        <a href="/" className="admin-back-store">
          Back to NOVA MARKET
        </a>
      </section>
    </main>
  );
}
