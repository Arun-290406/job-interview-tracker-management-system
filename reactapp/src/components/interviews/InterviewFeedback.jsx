import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/interviews/InterviewFeedback.css";

const InterviewFeedback = () => {
  const { user } = useAuth();

  // Mock feedback data
  const [feedbacks] = useState([
    {
      id: 1,
      candidate: "John Doe",
      interviewer: "HR Team",
      rating: 4,
      comments: "Strong communication skills but needs more technical depth.",
      date: "2025-09-01",
    },
    {
      id: 2,
      candidate: "Alice Johnson",
      interviewer: "Tech Lead",
      rating: 5,
      comments: "Excellent technical knowledge and problem-solving ability.",
      date: "2025-08-29",
    },
  ]);

  return (
    <div className="dashboard-container">
      <h2>💬 Interview Feedback</h2>
      <p>
        {user?.role === "admin"
          ? "Manage and review interview feedback from all candidates."
          : user?.role === "counselor"
          ? "Analyze interview feedback to guide candidates."
          : "Check feedback from your interviews to improve your performance."}
      </p>

      <div className="dashboard-cards">
        {feedbacks.map((fb) => (
          <div key={fb.id} className="dashboard-card">
            <h3>{fb.candidate}</h3>
            <p className="company">Interviewed by: {fb.interviewer}</p>
            <p>Rating: {fb.rating}/5</p>
            <p className="comments">"{fb.comments}"</p>
            <p className="date"> {fb.date}</p>

            {user?.role === "admin" ? (
              <div className="button-group">
                <button className="btn-primary">Edit</button>
                <button className="btn-danger">Delete</button>
              </div>
            ) : user?.role === "counselor" ? (
              <div className="button-group">
                <button className="btn-primary">Recommend Training</button>
                <button className="btn-secondary">Schedule Coaching</button>
              </div>
            ) : (
              <div className="button-group">
                <button className="btn-primary">Acknowledge</button>
                <button className="btn-secondary">Request Clarification</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InterviewFeedback;
