import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "../../styles/dashboard/CandidateDashboard.css";

const CandidateDashboard = () => {
  const data = [
    { month: "Jan", applications: 2 },
    { month: "Feb", applications: 4 },
    { month: "Mar", applications: 7 },
    { month: "Apr", applications: 10 },
  ];

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Candidate Dashboard</h1>
      </header>

      <section className="dashboard-grid">
        {/* Welcome Card */}
        <div className="dashboard-card">
          <h2>Welcome, Arun T!</h2>
          <p>Keep track of your applications and interviews.</p>
        </div>

        {/* Upcoming Interviews */}
        <div className="dashboard-card">
          <h2>Upcoming Interviews</h2>
          <p><strong>Software Engineer - Google</strong></p>
          <p className="muted">(Tomorrow, 10 AM)</p>
        </div>

        {/* Recent Applications */}
        <div className="dashboard-card">
          <h2>Recent Applications</h2>
          <p><strong>UX Designer - Apple</strong></p>
          <p className="muted">Status: Pending</p>
          <hr />
          <p><strong>Data Scientist - Penflix</strong></p>
          <p className="muted">Status: Interviewing</p>
        </div>

        {/* Application Analytics */}
        <div className="dashboard-card">
          <h2>Application Analytics</h2>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={data}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="applications" fill="#4a90e2" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CandidateDashboard;
