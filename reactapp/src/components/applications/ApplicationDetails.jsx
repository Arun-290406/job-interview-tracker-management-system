import React from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/applications/ApplicationDetails.css";

const ApplicationDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const application = {
    id,
    role: "Frontend Developer",
    company: "Google",
    status: "Under Review",
    appliedDate: "2025-08-25",
  };

  return (
    <div className="dashboard-container">
      <h2>📄 Application Details</h2>
      <p>
        {user?.role === "admin"
          ? "Manage and track candidate applications."
          : user?.role === "counselor"
          ? "Review applications and provide feedback to candidates."
          : "View the details of your job application."}
      </p>

      <div className="dashboard-card details-card">
        <h3>{application.role}</h3>
        <p className="company">Company: {application.company}</p>
        <p>Status: <span className={`status ${application.status.toLowerCase().replace(" ", "-")}`}>{application.status}</span></p>
        <p>Applied on: {application.appliedDate}</p>

        <div className="button-group">
          {user?.role === "admin" ? (
            <>
              <button className="btn-primary">Update Status</button>
              <button className="btn-danger">Delete Application</button>
            </>
          ) : user?.role === "counselor" ? (
            <>
              <button className="btn-primary">Add Feedback</button>
              <button className="btn-secondary">Suggest Next Steps</button>
            </>
          ) : (
            <>
              <button className="btn-primary">Edit Application</button>
              <button className="btn-secondary">Withdraw</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetails;
