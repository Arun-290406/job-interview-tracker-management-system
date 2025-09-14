import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";
import "../../styles/companies/CompanyComparison.css";

const CompanyComparison = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const companies = location.state?.companies || [];

  if (companies.length < 2) {
    return (
      <div className="dashboard-container">
        <h2>Company Comparison</h2>
        <p>Please select at least 2 companies to compare.</p>
        <button
          className="btn-primary"
          onClick={() => navigate("/companies/search")}
        >
          Go Back to Search
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h2>Company Comparison</h2>
      <p>
        {user?.role === "admin"
          ? "Manage and analyze company hiring trends."
          : user?.role === "counselor"
          ? "Compare companies to provide better guidance for candidates."
          : "Compare companies to make informed career choices."}
      </p>

      <div className="comparison-table">
        {/* Header */}
        <div className="comparison-row header-row">
          <div className="comparison-attribute">Attribute</div>
          {companies.map((company) => (
            <div key={company.id} className="comparison-company">
              {company.name}
            </div>
          ))}
        </div>

        {/* Location */}
        <div className="comparison-row">
          <div className="comparison-attribute">Location</div>
          {companies.map((company) => (
            <div key={company.id} className="comparison-company">
              {company.location}
            </div>
          ))}
        </div>

        {/* Openings */}
        <div className="comparison-row">
          <div className="comparison-attribute">Openings</div>
          {companies.map((company) => (
            <div key={company.id} className="comparison-company">
              {company.openings}
            </div>
          ))}
        </div>

        {/* Main Actions */}
        <div className="comparison-row">
          <div className="comparison-attribute">Main Actions</div>
          {companies.map((company) => (
            <div key={company.id} className="comparison-company">
              {user?.role === "admin" ? (
                <>
                  <button className="btn-primary">Edit</button>
                  <button className="btn-danger">Remove</button>
                </>
              ) : user?.role === "counselor" ? (
                <>
                  <button className="btn-primary">Recommend</button>
                  <button className="btn-secondary">Suggest Alt.</button>
                </>
              ) : (
                <>
                  <button className="btn-primary">Save</button>
                  <button className="btn-secondary">Apply</button>
                </>
              )}
            </div>
          ))}
        </div>

        {/* View Profile Row (aligned perfectly) */}
        <div className="comparison-row">
          <div className="comparison-attribute">Profile</div>
          {companies.map((company) => (
            <div key={company.id} className="comparison-company">
              <button
                className="btn-view"
                onClick={() => navigate(`/companies/profile/${company.id}`)}
              >
                View Profile
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyComparison;
