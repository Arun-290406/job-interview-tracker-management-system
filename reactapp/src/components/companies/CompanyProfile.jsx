import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/companies/CompanyProfile.css";

const CompanyProfile = () => {
  const { id } = useParams();
  const { user } = useAuth();

  // Mock company data
  const [company] = useState({
    id,
    name: "Google",
    industry: "Technology",
    description:
      "Google is a global leader in technology, specializing in search, advertising, cloud computing, and AI.",
    rating: "4.7",
    openings: 120,
    headquarters: "Mountain View, CA",
    founded: 1998,
  });

  return (
    <div className="dashboard-container">
      <h2>🏢 Company Profile</h2>
      <p>
        {user?.role === "admin"
          ? "Manage company details and monitor activity."
          : user?.role === "counselor"
          ? "Review company profile to guide candidates."
          : "Explore company information and decide if it’s a good fit."}
      </p>

      <div className="company-profile-card">
        <h3>{company.name}</h3>
        <p className="company-industry">{company.industry}</p>
        <p>{company.description}</p>

        <ul className="company-details">
          <li>Rating: {company.rating}</li>
          <li>Openings: {company.openings}</li>
          <li>HQ: {company.headquarters}</li>
          <li>Founded: {company.founded}</li>
        </ul>

        <div className="button-group">
          {user?.role === "admin" ? (
            <>
              <button className="btn-primary">Edit Profile</button>
              <button className="btn-danger">Remove Company</button>
            </>
          ) : user?.role === "counselor" ? (
            <>
              <button className="btn-primary">Recommend to Candidate</button>
              <button className="btn-secondary">Add Notes</button>
            </>
          ) : (
            <>
              <button className="btn-primary">Save Company</button>
              <button className="btn-secondary">Apply Now</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;
