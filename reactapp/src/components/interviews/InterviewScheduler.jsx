import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/interviews/InterviewScheduler.css";

const InterviewScheduler = () => {
  const { user } = useAuth();

  const [interviews] = useState([
    {
      id: 1,
      role: "Frontend Developer",
      company: "Google",
      date: "2025-09-15",
      time: "10:00 AM",
      status: "Scheduled",
    },
    {
      id: 2,
      role: "Backend Engineer",
      company: "Microsoft",
      date: "2025-09-18",
      time: "02:30 PM",
      status: "Pending Confirmation",
    },
  ]);

  return (
    <div className="dashboard-container">
      <h2>📅 Interview Scheduler</h2>
      <p>
        {user?.role === "admin"
          ? "Manage and oversee all candidate interview schedules."
          : user?.role === "counselor"
          ? "Guide candidates by reviewing and assigning interviews."
          : "Track and prepare for your upcoming interviews."}
      </p>

      <div className="dashboard-cards">
        {interviews.length > 0 ? (
          interviews.map((interview) => (
            <div key={interview.id} className="dashboard-card">
              <h3>{interview.role}</h3>
              <p className="company">{interview.company}</p>
              <p>
                {interview.date} at {interview.time}
              </p>
              <span
                className={`status ${interview.status
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                {interview.status}
              </span>

              {user?.role === "admin" ? (
                <div className="button-group">
                  <button className="btn-primary">Reschedule</button>
                  <button className="btn-danger">Cancel</button>
                </div>
              ) : user?.role === "counselor" ? (
                <div className="button-group">
                  <button className="btn-primary">Assign Prep</button>
                  <button className="btn-secondary">Add Feedback</button>
                </div>
              ) : (
                <div className="button-group">
                  <button className="btn-primary">Go to Prep</button>
                  <button className="btn-secondary">View Feedback</button>
                </div>
              )}
            </div>
          ))
        ) : (
          <p>No interviews scheduled yet.</p>
        )}
      </div>
    </div>
  );
};

export default InterviewScheduler;
