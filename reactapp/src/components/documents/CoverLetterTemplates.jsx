import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/documents/CoverLetter.css";

const CoverLetterTemplates = () => {
  const { user } = useAuth();

  // Mock templates
  const [templates] = useState([
    {
      id: 1,
      title: "General Job Application",
      description: "A professional template suitable for most job applications.",
    },
    {
      id: 2,
      title: "Tech Industry",
      description: "Optimized for software engineering and IT roles.",
    },
    {
      id: 3,
      title: "Creative Roles",
      description: "A modern, visually appealing template for design jobs.",
    },
  ]);

  return (
    <div className="coverletter-container">
      <h2>Cover Letter Templates</h2>
      <p>
        {user?.role === "admin"
          ? "Manage available templates for all candidates."
          : user?.role === "counselor"
          ? "Recommend and preview cover letter templates for candidates."
          : "Choose a template and start writing your personalized cover letter."}
      </p>

      <div className="coverletter-cards">
        {templates.map((tpl) => (
          <div key={tpl.id} className="coverletter-card">
            <h3>{tpl.title}</h3>
            <p>{tpl.description}</p>

            {user?.role === "admin" ? (
              <div className="button-group">
                <button className="btn-primary">Edit</button>
                <button className="btn-danger">Delete</button>
              </div>
            ) : user?.role === "counselor" ? (
              <div className="button-group">
                <button className="btn-primary">Recommend</button>
                <button className="btn-secondary">Preview</button>
              </div>
            ) : (
              <div className="button-group">
                <button className="btn-primary">Use Template</button>
                <button className="btn-secondary">Preview</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoverLetterTemplates;
