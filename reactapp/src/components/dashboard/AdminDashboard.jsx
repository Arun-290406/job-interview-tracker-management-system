import React from "react";
import {
  FaUsers,
  FaClipboardList,
  FaChartBar,
  FaCogs,
  FaUserShield,
} from "react-icons/fa";
import "../../styles/dashboard/AdminDashboard.css";

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p className="subtitle">
          Manage users, applications, and monitor system performance.
        </p>
      </header>

      {/* Stats Section */}
      <section className="dashboard-stats">
        <div className="stat-card">
          <FaUsers className="stat-icon" />
          <div>
            <h2>1,024</h2>
            <p>Total Users</p>
          </div>
        </div>

        <div className="stat-card">
          <FaClipboardList className="stat-icon" />
          <div>
            <h2>245</h2>
            <p>Applications</p>
          </div>
        </div>

        <div className="stat-card">
          <FaChartBar className="stat-icon" />
          <div>
            <h2>87%</h2>
            <p>System Uptime</p>
          </div>
        </div>

        <div className="stat-card">
          <FaUserShield className="stat-icon" />
          <div>
            <h2>12</h2>
            <p>Admins Active</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="dashboard-content">
        <div className="content-card">
          <h3>Recent User Registrations</h3>
          <ul>
            <li>Emma Johnson – Counselor</li>
            <li>David Smith – Candidate</li>
            <li>Sophia Lee – Admin</li>
          </ul>
        </div>

        <div className="content-card">
          <h3>System Alerts</h3>
          <ul>
            <li>High server load detected</li>
            <li>Backup completed successfully</li>
            <li>Security scan passed</li>
          </ul>
        </div>

        <div className="content-card">
          <h3>Quick Actions</h3>
          <button className="action-btn">
            <FaCogs /> Manage Settings
          </button>
          <button className="action-btn">
            <FaUsers /> Manage Users
          </button>
          <button className="action-btn">
            <FaClipboardList /> Review Applications
          </button>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
