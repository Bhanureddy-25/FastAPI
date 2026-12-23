import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [email, setEmail] = useState(state?.email ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const { password } = Object.fromEntries(
      new FormData(event.currentTarget)
    );

    setError("");
    setSaving(true);

    try {
      const { data: user } = await api.post("/auth/login", {
        email: email.trim(),
        password,
      });

      setUser(user);
      navigate("/", { replace: true });
    } catch (err) {
      const status = err.response?.status;

      if (status === 401) {
        setError("Incorrect email or password.");
      } else if (status === 403) {
        setError("Please verify your email before logging in.");
      } else if (status === 404) {
        setError("Login endpoint not found. Check the FastAPI URL.");
      } else if (!err.response) {
        setError("Could not reach FastAPI. Check that the backend is running.");
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <form onSubmit={handleSubmit}>
          <h1>Login</h1>

          {state?.message && <p role="status">{state.message}</p>}

          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>

          {error && <p role="alert">{error}</p>}

          <button type="submit" className="submit-btn" disabled={saving}>
            {saving ? "Logging in…" : "Login"}
          </button>

          <p>
            <Link to="/verify-email" state={{ email: email.trim() }}>
              Verify your email
            </Link>
          </p>
          <p>
            New here? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}