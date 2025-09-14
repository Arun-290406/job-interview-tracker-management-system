import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/auth/LoginForm.css";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);

    if (result.success) {
      // Redirect based on role
      if (result.role === "candidate") navigate("/candidate");
      else if (result.role === "counselor") navigate("/counselor");
      else if (result.role === "admin") navigate("/admin");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <h1>Job Interview Tracker</h1>
        <p>Track your future, seamlessly.</p>
      </div>
      <div className="login-right">
        <form className="login-box" onSubmit={handleSubmit}>
          <h2>Login</h2>

          {error && <p className="error-text">{error}</p>}

          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
          <a href="#">Forgot Password?</a>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
