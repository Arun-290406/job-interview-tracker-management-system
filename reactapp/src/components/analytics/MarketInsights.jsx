import React from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/analytics/MarketInsights.css";

const MarketInsights = () => {
  const { user } = useAuth();

  return (
    <div className="market-container">
      <h2>Market Insights</h2>
      <p>
        {user?.role === "admin"
          ? "System-wide job market analytics and hiring insights."
          : user?.role === "counselor"
          ? "Help guide candidates with the latest hiring trends."
          : "Discover the latest job market trends to plan your career path."}
      </p>

      <div className="market-cards">
        {user?.role === "admin" ? (
          <>
            {/* Admin View */}
            <div className="market-card">
              <h3>Top Industries Hiring</h3>
              <p>Technology, Healthcare, and Finance lead global demand.</p>
              <button className="btn-primary">View Full Report</button>
            </div>

            <div className="market-card">
              <h3>Salary Distribution</h3>
              <p>Average salaries rose 10% YoY across all industries.</p>
              <button className="btn-secondary">Explore Salaries</button>
            </div>

            <div className="market-card">
              <h3>Recruitment Trends</h3>
              <p>Remote hiring and hybrid roles dominate 2025 trends.</p>
              <button className="btn-primary">See Breakdown</button>
            </div>

            <div className="market-card">
              <h3>Critical Skill Gaps</h3>
              <p>AI/ML, Cloud Security, and Data Science remain shortages.</p>
              <button className="btn-secondary">Gap Analysis</button>
            </div>
          </>
        ) : user?.role === "counselor" ? (
          <>
            {/* Counselor View */}
            <div className="market-card">
              <h3>Candidate Opportunities</h3>
              <p>Guide candidates toward Tech, Healthcare, and Green Energy.</p>
              <button className="btn-primary">Match Candidates</button>
            </div>

            <div className="market-card">
              <h3>Salary Benchmarks</h3>
              <p>Entry-level engineers earn 20% more than last year.</p>
              <button className="btn-secondary">Use in Counseling</button>
            </div>

            <div className="market-card">
              <h3>Emerging Job Roles</h3>
              <p>AI Trainers, Sustainability Analysts, and Cloud Architects.</p>
              <button className="btn-primary">Explore Roles</button>
            </div>

            <div className="market-card">
              <h3>Skill Development Focus</h3>
              <p>Encourage Cloud, AI/ML, and Cybersecurity certifications.</p>
              <button className="btn-secondary">Recommend Resources</button>
            </div>
          </>
        ) : (
          <>
            {/* Candidate View */}
            <div className="market-card">
              <h3>Hot Job Locations</h3>
              <p>Remote jobs are booming; NY, SF, and Austin lead hiring.</p>
              <button className="btn-primary">See Locations</button>
            </div>

            <div className="market-card">
              <h3>Salary Insights</h3>
              <p>Software Engineers enjoy 12% YoY salary growth.</p>
              <button className="btn-secondary">Check Salaries</button>
            </div>

            <div className="market-card">
              <h3>Top Industries Hiring</h3>
              <p>Technology, Healthcare, and FinTech have the most demand.</p>
              <button className="btn-primary">Browse Jobs</button>
            </div>

            <div className="market-card">
              <h3>In-demand Skills</h3>
              <p>Focus on AI, Cloud Computing, and Cybersecurity.</p>
              <button className="btn-secondary">Upskill Now</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MarketInsights;
