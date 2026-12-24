import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const { name, email, password } = Object.fromEntries(new FormData(form));

    setError("");
    setSaving(true);

    try {
      const { data: user } = await api.post("/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      navigate("/verify-email", {
        state: { email: user.email },
      });
    } catch (err) {
      const detail = err.response?.data?.detail;

      if (Array.isArray(detail)) {
        setError(detail.map((item) => item.msg).join(" "));
      } else {
        setError(typeof detail === "string" ? detail : "Registration failed.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <form onSubmit={handleSubmit}>
          <h1>Create an account</h1>

          <label>
            Name
            <input name="name" autoComplete="name" required minLength={2} />
          </label>

          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
            />
          </label>

          <button type="submit" className="submit-btn" disabled={saving}>
            {saving ? "Registering…" : "Register"}
          </button>

          {error && <p role="alert">{error}</p>}
        </form>
      </div>
    </div>
  );
}