import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); // for redirecting after registration

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });
      setMessage(res.data.message || "Registered successfully!");
      // redirect to login after 1 second
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed!");
    }
  };

  return (
    <form className="auth-form-container" onSubmit={handleRegister}>
      <div className="auth-form-title">Register</div>
      <label className="auth-form-label" htmlFor="name">
        Name
      </label>
      <input
        className="auth-form-input"
        type="text"
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        required
      />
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
        Register
      </button>
      {message && <div className="auth-message">{message}</div>}
      <Link className="auth-link" to="/login">
        Already have an account? Login
      </Link>
    </form>
  );
};

export default Register;
