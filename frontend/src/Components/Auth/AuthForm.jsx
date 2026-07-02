import React, { useState } from "react";
import { Link } from "react-router-dom";
import apiInstance from "../../Utility/apiInstance";
import logo from "../../assets/ImagesForInitialUse/image/logo.png";
import styles from "./AuthForm.module.css";

// Step 1: Get user information - registration and login.
// On success, stores the JWT so MovieCard likes + Recommendations work.
function AuthForm({ onAuthSuccess }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const body =
        mode === "login" ? { email, password } : { name, email, password };

      const res = await apiInstance.post(endpoint, body);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (onAuthSuccess) onAuthSuccess(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <Link to="/" className={styles.logoLink}>
          <img src={logo} alt="Netflix" className={styles.logo} />
        </Link>
      </div>

      <div className={styles.wrapper}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <h1 className={styles.title}>
            {mode === "login" ? "Enter your info to sign in" : "Sign up now to start watching"}
          </h1>
          <p className={styles.subtitle}>
            {mode === "login" ? (
              <>
                Or{" "}
                <span className={styles.switchLink} onClick={() => setMode("register")}>
                  get started with a new account.
                </span>
              </>
            ) : (
              "Enter your details to create an account."
            )}
          </p>

          {mode === "register" && (
            <input
              className={styles.input}
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            className={styles.input}
            type="email"
            placeholder="Email or mobile number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className={styles.error}>{error}</p>}

          <button className={styles.submitBtn} type="submit" disabled={loading}>
            {loading ? "Please wait..." : mode === "login" ? "Continue" : "Sign Up"}
          </button>

          <p className={styles.switchText}>
            {mode === "login" ? "New here?" : "Already have an account?"}{" "}
            <span
              className={styles.switchLink}
              onClick={() => setMode(mode === "login" ? "register" : "login")}
            >
              {mode === "login" ? "Sign up now" : "Sign in"}
            </span>
          </p>

          <div className={styles.helpRow}>
            <span className={styles.recaptcha}>
              This page is protected by Google reCAPTCHA to ensure you're not a bot.
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AuthForm;
