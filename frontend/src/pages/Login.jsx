import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); // for redirecting after login

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "https://lc-corporate-web-development-internship.onrender.com/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", res.data.token);
      setMessage("Login successful!");

      // redirect to notes dashboard after 1 second
      setTimeout(() => {
        navigate("/notes");
      }, 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed!");
    }
  };

  return (
    <form className="auth-form-container" onSubmit={handleLogin}>
      <div className="auth-form-title">Login</div>
      <label className="auth-form-label" htmlFor="email">
        Email
      </label>
      <input
        className="auth-form-input"
        type="email"
        id="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
      />
      <label className="auth-form-label" htmlFor="password">
        Password
      </label>
      <input
        className="auth-form-input"
        type="password"
        id="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        required
      />
      <button className="auth-btn" type="submit">
        Login
      </button>
      {message && <div className="auth-message">{message}</div>}
      <Link className="auth-link" to="/register">
        Don't have an account? Register
      </Link>
    </form>
  );
};

export default Login;
