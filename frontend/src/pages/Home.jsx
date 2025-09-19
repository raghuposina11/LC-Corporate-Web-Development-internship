import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="home-hero">
    <div className="home-title">Welcome to NoteKeeper</div>
    <div className="home-desc">
      Effortlessly create, edit, and manage your notes in a secure and beautiful
      environment.
      <br />
      Organize your thoughts, ideas, and tasks—all in one place.
    </div>
    <div className="home-btn-group">
      <Link className="home-btn" to="/register">
        Get Started
      </Link>
      <Link className="home-btn" to="/login">
        Login
      </Link>
    </div>
  </div>
);

export default Home;
