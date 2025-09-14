import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/applications/ApplicationForm.css";

const ApplicationForm = () => {
  const { user } = useAuth();
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("applied");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Application saved: ${company} - ${role} (${status})`);
    setCompany("");
    setRole("");
    setStatus("applied");
  };

  return (
    <div className="dashboard-container">
      <h2>📄 New Application</h2>
      <p>
        {user?.role === "admin"
          ? "Admins can add job applications on behalf of candidates."
          : user?.role === "counselor"
          ? "Counselors can help candidates submit applications."
          : "Fill in details to add a new job application."}
      </p>

      <form className="application-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Company Name</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter company name"
            required
          />
        </div>

        <div className="form-group">
          <label>Role</label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Enter role"
            required
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            required
          >
            <option value="applied">Applied</option>
            <option value="under-review">Under Review</option>
            <option value="interview">Interview Scheduled</option>
            <option value="offered">Offered</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Save Application
          </button>
          <button
            type="reset"
            className="btn-secondary"
            onClick={() => {
              setCompany("");
              setRole("");
              setStatus("applied");
            }}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationForm;
