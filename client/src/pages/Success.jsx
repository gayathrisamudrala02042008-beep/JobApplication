import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Success() {
  const location = useLocation();
  const message = location.state?.message || 'Application submitted successfully.'; /*If location.state  exists → use it
👉 Otherwise → use default message.simply If state exists, give me message inside it.*/

  return (
    <section className="page-container">
      <div className="success-card">
        <h2>Application Submitted</h2>
        <p>{message}</p>
        <div className="success-actions">
          <Link to="/joblist" className="btn-primary">
            Browse More Jobs
          </Link>
          <Link to="/my-applications" className="btn-outline">
            View My Applications
          </Link>
        </div>
      </div>
    </section>
  );
}
