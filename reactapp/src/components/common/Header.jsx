import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import "../../styles/common/Header.css";

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="app-header">
      <h2 className="logo">Job Interview Tracker</h2>

      <div className="user-section">
        <FaUserCircle className="user-icon" />
        <span className="username">{user?.role || "Guest"}</span>
        {user && (
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
