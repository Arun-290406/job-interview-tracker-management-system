import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/documents/ResumeBuilder.css";

const ResumeBuilder = () => {
  const { user } = useAuth();

  // Candidate’s sample resume
  const [resume] = useState({
    name: "John Doe",
    title: "Frontend Developer",
    summary: "Passionate about building scalable web apps with React.",
    skills: ["React", "JavaScript", "CSS", "Node.js"],
    experience: [
      { company: "Google", role: "Frontend Intern", years: "2024 - 2025" },
    ],
  });

  // Admin & Counselor can view multiple resumes
  const [allResumes] = useState([
    {
      id: 1,
      name: "Alice Johnson",
      title: "Backend Developer",
      skills: ["Java", "Spring Boot", "SQL"],
    },
    {
      id: 2,
      name: "Bob Smith",
      title: "UI/UX Designer",
      skills: ["Figma", "Adobe XD", "Prototyping"],
    },
  ]);

  return (
    <div className="dashboard-container">
      <h2>Resume Builder</h2>
      <p>
        {user?.role === "admin"
          ? "Manage and review candidate resumes."
          : user?.role === "counselor"
          ? "Review resumes and provide feedback to candidates."
          : "Create and customize your professional resume."}
      </p>

      {user?.role === "candidate" ? (
        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>{resume.name}</h3>
            <p className="company">{resume.title}</p>
            <p>{resume.summary}</p>

            <h4>Skills</h4>
            <ul>
              {resume.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>

            <h4>Experience</h4>
            <ul>
              {resume.experience.map((exp, i) => (
                <li key={i}>
                  {exp.role} @ {exp.company} ({exp.years})
                </li>
              ))}
            </ul>

            <div className="button-group">
              <button className="btn-primary">Export as PDF</button>
              <button className="btn-secondary">Edit Resume</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="dashboard-cards">
          {allResumes.map((r) => (
            <div key={r.id} className="dashboard-card">
              <h3>{r.name}</h3>
              <p className="company">{r.title}</p>
              <h4>Skills:</h4>
              <p>{r.skills.join(", ")}</p>

              {user?.role === "admin" ? (
                <div className="button-group">
                  <button className="btn-primary">View</button>
                  <button className="btn-danger">Delete</button>
                </div>
              ) : (
                <div className="button-group">
                  <button className="btn-primary">Review</button>
                  <button className="btn-secondary">Suggest Edits</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResumeBuilder;
