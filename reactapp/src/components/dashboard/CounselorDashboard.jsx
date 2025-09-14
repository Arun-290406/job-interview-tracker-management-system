import React from "react";
import { FaUserGraduate, FaComments, FaChartLine, FaClipboardCheck } from "react-icons/fa";
import "../../styles/dashboard/CounselorDashboard.css";

const CounselorDashboard = () => {
  return (
    <div className="counselor-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <h1>Career Counselor Dashboard</h1>
        <p className="subtitle">
          Manage candidates, provide guidance, and track overall progress.
        </p>
      </header>

      {/* Stats Section */}
      <section className="dashboard-stats">
        <div className="stat-card">
          <FaUserGraduate className="stat-icon" />
          <div>
            <h2>120</h2>
            <p>Active Candidates</p>
          </div>
        </div>

        <div className="stat-card">
          <FaComments className="stat-icon" />
          <div>
            <h2>35</h2>
            <p>Advisory Sessions</p>
          </div>
        </div>

        <div className="stat-card">
          <FaClipboardCheck className="stat-icon" />
          <div>
            <h2>18</h2>
            <p>Pending Reviews</p>
          </div>
        </div>

        <div className="stat-card">
          <FaChartLine className="stat-icon" />
          <div>
            <h2>92%</h2>
            <p>Success Rate</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="dashboard-content">
        <div className="content-card">
          <h3>Recent Candidate Activity</h3>
          <ul>
            <li>John updated his resume</li>
            <li>Sarah completed an interview prep session</li>
            <li>Michael submitted a new job application</li>
          </ul>
        </div>

        <div className="content-card">
          <h3>Upcoming Sessions</h3>
          <ul>
            <li>Mentorship with Anna – Sept 15</li>
            <li>Resume Review with David – Sept 16</li>
            <li>Interview Prep with Emma – Sept 18</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default CounselorDashboard;
