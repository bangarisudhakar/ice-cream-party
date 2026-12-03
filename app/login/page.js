

"use client";

import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Login failed");
      window.location.href = result.user.role === "admin" ? "/admin" : "/";
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🍦 Welcome Back!</h1>
        <p>Login to your Ice Cream Party account</p>

        <form onSubmit={handleLogin}>
          {error && <p role="alert" style={{ color: "#b42318" }}>{error}</p>}
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button className="login-btn" type="submit" disabled={busy}>
            {busy ? "Signing in…" : "Login"}
          </button>
        </form>

        <p className="login-footer">
          Don't have an account?{" "}
          <Link href="/register">Register here</Link>
        </p>
      </div>

      <style jsx>{`
        .login-container {
          min-height: 80vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #fff5f7;
          padding: 30px;
        }

        .login-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          width: 100%;
          max-width: 420px;
          box-shadow: 0 8px 30px #00000012;
        }

        h1 {
          text-align: center;
          color: #d94678;
        }

        p {
          text-align: center;
          color: #777;
        }

        label {
          display: block;
          margin: 18px 0 7px;
          font-weight: 600;
        }

        input {
          width: 100%;
          padding: 13px;
          border: 1px solid #ddd;
          border-radius: 9px;
          box-sizing: border-box;
        }

        .password-field {
          display: flex;
          gap: 8px;
        }

        .password-field input {
          flex: 1;
          min-width: 0;
        }

        .password-field button {
          border: none;
          background: #fce7ef;
          color: #d94678;
          border-radius: 8px;
          padding: 0 12px;
          cursor: pointer;
        }

        .login-btn {
          width: 100%;
          padding: 14px;
          margin-top: 25px;
          background: #d94678;
          color: white;
          border: none;
          border-radius: 9px;
          font-size: 16px;
          cursor: pointer;
        }

        .login-btn:hover {
          background: #be315f;
        }

        .login-footer {
          margin-top: 22px;
          font-size: 14px;
        }

        .login-footer a {
          color: #d94678;
          font-weight: bold;
          text-decoration: none;
        }
      `}</style>
    </div>
  );
}
