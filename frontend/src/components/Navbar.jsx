import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const navStyle = {
    padding: "16px 32px",
    background: "linear-gradient(90deg, #4f8cff 0%, #235390 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
    borderRadius: "0 0 16px 16px",
  };

  const linkStyle = {
    color: "#fff",
    textDecoration: "none",
    marginRight: "18px",
    fontWeight: 500,
    fontSize: "1.1rem",
    transition: "color 0.2s",
  };

  const linkHoverStyle = {
    color: "#ffd700",
  };

  return (
    <nav style={navStyle}>
      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        
        {!token && (
          <>
            <Link to="/register" style={linkStyle}>Register</Link>
            <Link to="/login" style={linkStyle}>Login</Link>
          </>
        )}

        {token && (
          <Link to="/notes" style={linkStyle}>Notes</Link>
        )
        }
      </div>
      {token && (
        <button className="app-btn" onClick={handleLogout}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;
