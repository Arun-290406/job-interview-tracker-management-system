import React from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/applications/ApplicationList.css";

const ApplicationList = () => {
  const { user, getApplications } = useAuth();
  const applications = getApplications();

  const getTitle = () => {
    if (user?.role === "admin") return "All Applications";
    if (user?.role === "counselor") return "Candidate Applications";
    return " My Applications";
  };

  return (
    <div className="application-list-container">
      <h2>{getTitle()}</h2>
      <p className="subtitle">
        {user?.role === "admin"
          ? "View and manage all job applications across the system."
          : user?.role === "counselor"
          ? "Track applications of your assigned candidates."
          : "Keep track of your job applications."}
      </p>

      <ul className="application-list">
        {applications.length > 0 ? (
          applications.map((app) => (
            <li key={app.id} className="application-card">
              <div className="app-header">
                <h3>{app.position}</h3>
                <span
                  className={`status ${app.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {app.status}
                </span>
              </div>

              <p className="company">🏢 {app.company}</p>

              {user?.role === "admin" && (
                <p className="candidate">👤 Candidate: {app.candidate}</p>
              )}

              {user?.role === "counselor" && (
                <p className="candidate">👤 Assigned to: {app.candidate}</p>
              )}

              <div className="card-actions">
                <button className="btn-view">View</button>
                {user?.role !== "candidate" && (
                  <button className="btn-manage">Manage</button>
                )}
              </div>
            </li>
          ))
        ) : (
          <p className="empty">No applications found.</p>
        )}
      </ul>
    </div>
  );
};

export default ApplicationList;
