import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/documents/DocumentLibrary.css";

const DocumentLibrary = () => {
  const { user } = useAuth();

  // Mock documents
  const [resumes] = useState([
    { id: 1, name: "John Doe - Resume", type: "resume", lastUpdated: "2025-09-01" },
  ]);

  const [coverLetters] = useState([
    { id: 1, title: "General Job Application", type: "cover-letter", lastUpdated: "2025-08-28" },
    { id: 2, title: "Tech Industry", type: "cover-letter", lastUpdated: "2025-08-20" },
  ]);

  return (
    <div className="dashboard-container">
      <h2>Document Library</h2>
      <p>
        {user?.role === "admin"
          ? "Manage resumes and cover letters uploaded by candidates."
          : user?.role === "counselor"
          ? "Review and suggest improvements on candidate documents."
          : "Store and manage your resumes and cover letters in one place."}
      </p>

      {/* Resumes Section*/}
      <h3>Resumes</h3>
      <div className="dashboard-cards">
        {resumes.map((resume) => (
          <div key={resume.id} className="dashboard-card">
            <h3>{resume.name}</h3>
            <p className="company">Last updated: {resume.lastUpdated}</p>

            {user?.role === "admin" ? (
              <div className="button-group">
                <button className="btn-primary">View</button>
                <button className="btn-danger">Delete</button>
              </div>
            ) : user?.role === "counselor" ? (
              <div className="button-group">
                <button className="btn-primary">Review</button>
                <button className="btn-secondary">Suggest Edits</button>
              </div>
            ) : (
              <div className="button-group">
                <button className="btn-primary">Edit Resume</button>
                <button className="btn-secondary">Export as PDF</button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Cover Letters Section*/}
      <h3 style={{ marginTop: "30px" }}>Cover Letters</h3>
      <div className="dashboard-cards">
        {coverLetters.map((cl) => (
          <div key={cl.id} className="dashboard-card">
            <h3>{cl.title}</h3>
            <p className="company">Last updated: {cl.lastUpdated}</p>

            {user?.role === "admin" ? (
              <div className="button-group">
                <button className="btn-primary">View</button>
                <button className="btn-danger">Delete</button>
              </div>
            ) : user?.role === "counselor" ? (
              <div className="button-group">
                <button className="btn-primary">Review</button>
                <button className="btn-secondary">Recommend Template</button>
              </div>
            ) : (
              <div className="button-group">
                <button className="btn-primary">Edit Letter</button>
                <button className="btn-secondary">Use Template</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentLibrary;
