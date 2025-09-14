import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/applications/ApplicationFilters.css";

const ApplicationFilters = () => {
  const { user } = useAuth();
  const [status, setStatus] = useState("");
  const [company, setCompany] = useState("");
  const [date, setDate] = useState("");

  return (
    <div className="dashboard-container">
      <h2>🔍 Application Filters</h2>
      <p>
        {user?.role === "admin"
          ? "Filter and review candidate applications by status, date, or company."
          : user?.role === "counselor"
          ? "Apply filters to analyze candidate applications effectively."
          : "Narrow down your job applications with filters."}
      </p>

      <div className="filters-card">
        <div className="filter-group">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All</option>
            <option value="applied">Applied</option>
            <option value="under-review">Under Review</option>
            <option value="interview">Interview Scheduled</option>
            <option value="offered">Offered</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Company</label>
          <input
            type="text"
            placeholder="Enter company name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Date Applied</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="filter-actions">
          <button className="btn-primary">Apply Filters</button>
          <button
            className="btn-secondary"
            onClick={() => {
              setStatus("");
              setCompany("");
              setDate("");
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationFilters;
