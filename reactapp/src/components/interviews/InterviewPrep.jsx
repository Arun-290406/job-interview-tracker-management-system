import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/interviews/InterviewPrep.css";

const InterviewPrep = () => {
  const { user } = useAuth();

  // Mock prep resources
  const [resources] = useState([
    {
      id: 1,
      title: "Behavioral Questions",
      description: "Common HR interview questions to test communication skills.",
      type: "practice",
    },
    {
      id: 2,
      title: "Technical Quiz - React",
      description: "Sharpen your React knowledge with these 20 questions.",
      type: "quiz",
    },
    {
      id: 3,
      title: "Mock Interview Session",
      description: "Schedule a live mock interview with a counselor.",
      type: "session",
    },
  ]);

  return (
    <div className="dashboard-container">
      <h2>🎯 Interview Prep</h2>
      <p>
        {user?.role === "admin"
          ? "Manage interview preparation materials for candidates."
          : user?.role === "counselor"
          ? "Assign practice tasks and track candidate preparation."
          : "Access resources to prepare and boost your interview performance."}
      </p>

      <div className="dashboard-cards">
        {resources.map((res) => (
          <div key={res.id} className="dashboard-card">
            <h3>{res.title}</h3>
            <p className="desc">{res.description}</p>

            {user?.role === "admin" ? (
              <div className="button-group">
                <button className="btn-primary">Edit</button>
                <button className="btn-danger">Delete</button>
              </div>
            ) : user?.role === "counselor" ? (
              <div className="button-group">
                <button className="btn-primary">Assign</button>
                <button className="btn-secondary">Review Progress</button>
              </div>
            ) : (
              <div className="button-group">
                <button className="btn-primary">Start</button>
                <button className="btn-secondary">Save for Later</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterviewPrep;
