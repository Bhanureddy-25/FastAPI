import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function VerifyEmail() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const emailInput = useRef(null);

  const [email, setEmail] = useState(state?.email ?? "");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function sendOtp() {
    if (!emailInput.current.reportValidity()) return;

    setError("");
    setMessage("");
    setPending(true);

    try {
      const { data } = await api.post("/auth/send-otp", {
        email: email.trim(),
      });

      setMessage(data.message);
    } catch (requestError) {
      const detail = requestError.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Could not request a code.");
    } finally {
      setPending(false);
    }
  }

  async function verifyOtp(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setPending(true);

    try {
      const { data } = await api.post("/auth/verify-otp", {
        email: email.trim(),
        otp: otp.trim(),
      });

      if (data.is_verified === true) {
        navigate("/login", {
          replace: true,
          state: {
            email: email.trim(),
            message: "Email verified. Log in with your registration password.",
          },
        });
      } else {
        setError("Verification could not be confirmed.");
      }
    } catch (requestError) {
      const detail = requestError.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Could not verify the code.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main>
      <h1>Verify your email</h1>

      <form onSubmit={verifyOtp}>
        <label htmlFor="verify-email">Registered email</label>
        <input
          ref={emailInput}
          id="verify-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={pending}
          required
        />

        <button type="button" onClick={sendOtp} disabled={pending}>
          Send OTP
        </button>

        <label htmlFor="verification-code">Six-digit code</label>
        <input
          id="verification-code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          maxLength={6}
          value={otp}
          onChange={(event) => setOtp(event.target.value)}
          disabled={pending}
          required
        />

        {message && <p role="status">{message}</p>}
        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={pending}>
          Verify email
        </button>
      </form>
    </main>
  );
}