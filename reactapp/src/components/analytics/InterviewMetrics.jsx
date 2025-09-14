import React from "react";
import { useAuth } from "../../context/AuthContext";
import "../../styles/analytics/InterviewMetrics.css";


const InterviewMetrics = () => {
  const { user } = useAuth();

  return (
    <div className="metrics-container">
      <h2>Interview Metrics</h2>
      <p>
        {user?.role === "admin"
          ? "System-wide interview analytics and performance overview."
          : user?.role === "counselor"
          ? "Track candidate coaching sessions and improvements."
          : "Track your interview performance and progress over time."}
      </p>

      <div className="metrics-cards">
        {user?.role === "admin" ? (
          <>
            <div className="metrics-card">
              <h3>Total Interviews</h3>
              <p>120 interviews scheduled this month.</p>
              <button className="btn-primary">View All</button>
            </div>

            <div className="metrics-card">
              <h3>Overall Success Rate</h3>
              <p>42% of interviews moved to the next stage.</p>
              <button className="btn-secondary">Detailed Report</button>
            </div>

            <div className="metrics-card">
              <h3>Top Performing Departments</h3>
              <p>Engineering and Product teams have the highest selection rate.</p>
              <button className="btn-primary">See Breakdown</button>
            </div>

            <div className="metrics-card">
              <h3>Candidate Drop-off Stage</h3>
              <p>Most drop-offs happen during technical rounds.</p>
              <button className="btn-secondary">Mitigate Issues</button>
            </div>
          </>
        ) : user?.role === "counselor" ? (
          <>
            <div className="metrics-card">
              <h3>Coaching Sessions</h3>
              <p>You have 8 candidate sessions scheduled this week.</p>
              <button className="btn-primary">View Schedule</button>
            </div>

            <div className="metrics-card">
              <h3>Improvement Rate</h3>
              <p>70% of your candidates improved after mock interviews.</p>
              <button className="btn-secondary">Track Progress</button>
            </div>

            <div className="metrics-card">
              <h3>Common Struggles</h3>
              <p>Most candidates need help with behavioral interview answers.</p>
              <button className="btn-primary">Provide Resources</button>
            </div>

            <div className="metrics-card">
              <h3>Feedback Trends</h3>
              <p>Positive feedback increased 15% after coaching sessions.</p>
              <button className="btn-secondary">See Feedback</button>
            </div>
          </>
        ) : (
          <>
            <div className="metrics-card">
              <h3>Upcoming Interviews</h3>
              <p>You have 2 interviews scheduled this week.</p>
              <button className="btn-primary">View Schedule</button>
            </div>

            <div className="metrics-card">
              <h3>My Success Rate</h3>
              <p>60% of your interviews moved to the next round.</p>
              <button className="btn-secondary">View Details</button>
            </div>

            <div className="metrics-card">
              <h3>Feedback Score</h3>
              <p>Your average rating: 4.2 / 5 from interviewers.</p>
              <button className="btn-primary">Read Feedback</button>
            </div>

            <div className="metrics-card">
              <h3>Challenging Stage</h3>
              <p>Your biggest challenge is in the technical round.</p>
              <button className="btn-secondary">Get Prep Material</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InterviewMetrics;