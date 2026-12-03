
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Registration failed");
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
        <h1>🍦 Create Account</h1>
        <p>Join our Ice Cream Party family!</p>

        <form onSubmit={handleRegister}>
          {error && <p role="alert" style={{ color: "#b42318" }}>{error}</p>}
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button className="login-btn" type="submit" disabled={busy}>
            {busy ? "Creating account…" : "Register"}
          </button>
        </form>

        <p className="login-footer">
          Already have an account?{" "}
          <Link href="/login">Login here</Link>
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
          padding: 35px;
          border-radius: 20px;
          width: 100%;
          max-width: 420px;
          box-shadow: 0 8px 30px #00000012;
        }
        h1, p {
          text-align: center;
        }
        h1 {
          color: #d94678;
        }
        p {
          color: #777;
        }
        label {
          display: block;
          margin: 15px 0 7px;
          font-weight: 600;
        }
        input {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 9px;
          box-sizing: border-box;
        }
        .login-btn {
          width: 100%;
          padding: 14px;
          margin-top: 22px;
          background: #d94678;
          color: white;
          border: none;
          border-radius: 9px;
          cursor: pointer;
        }
        .login-footer {
          margin-top: 20px;
          font-size: 14px;
        }
        a {
          color: #d94678;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
}
