import React from "react";
import { useAuth } from "../../context/AuthContext";
import InterviewMetrics from "./InterviewMetrics";
import MarketInsights from "./MarketInsights";
import "../../styles/analytics/ApplicationAnalytics.css";

const ApplicationAnalytics = () => {
  const { user } = useAuth();

  return (
    <div className="analytics-container">
      <h2>Application Analytics</h2>
      <p>
        {user?.role === "admin"
          ? "System-wide overview of job applications and hiring analytics."
          : user?.role === "counselor"
          ? "Monitor candidate progress and provide better career guidance."
          : "Track and improve your job application journey."}
      </p>

      <div className="analytics-cards">
        {user?.role === "admin" ? (
          <>
            {/* Admin View */}
            <div className="analytics-card">
              <h3>Total Applications</h3>
              <p>12,450 applications recorded this year.</p>
              <button className="btn-primary">View All Applications</button>
            </div>

            <div className="analytics-card">
              <h3>Success Rate</h3>
              <p>35% of applications resulted in interviews.</p>
              <button className="btn-secondary">See Trends</button>
            </div>

            <div className="analytics-card">
              <h3>Top Hiring Companies</h3>
              <p>Google, Amazon, and JPMorgan lead hires this quarter.</p>
              <button className="btn-primary">View Report</button>
            </div>
          </>
        ) : user?.role === "counselor" ? (
          <>
            {/* Counselor View */}
            <div className="analytics-card">
              <h3>Candidate Applications</h3>
              <p>Avg. 25 applications per candidate this month.</p>
              <button className="btn-primary">View Candidate Data</button>
            </div>

            <div className="analytics-card">
              <h3>Interview Conversion</h3>
              <p>40% of counselor-guided applications reached interviews.</p>
              <button className="btn-secondary">Improve Guidance</button>
            </div>

            <div className="analytics-card">
              <h3>Rejected Applications</h3>
              <p>15% rejection due to resume/cover letter gaps.</p>
              <button className="btn-primary">Recommend Fixes</button>
            </div>
          </>
        ) : (
          <>
            {/* Candidate View */}
            <div className="analytics-card">
              <h3>My Applications</h3>
              <p>You’ve applied to 18 jobs this month.</p>
              <button className="btn-primary">View My Applications</button>
            </div>

            <div className="analytics-card">
              <h3>Interview Success</h3>
              <p>3 out of 5 interviews progressed to the next stage.</p>
              <button className="btn-secondary">See My Stats</button>
            </div>

            <div className="analytics-card">
              <h3>Rejections</h3>
              <p>2 applications were rejected. Learn from feedback.</p>
              <button className="btn-primary">Improve My Profile</button>
            </div>
          </>
        )}
      </div>

      {/* Integrated Metrics + Insights */}
      <div className="analytics-subsection">
        <InterviewMetrics />
        <MarketInsights />
      </div>
    </div>
  );
};

export default ApplicationAnalytics;
