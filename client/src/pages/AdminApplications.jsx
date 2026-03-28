import React, { useEffect, useState } from 'react';
import { getStoredApplications, setStoredApplications } from '../context/AuthContext.jsx';

/*In ApplyJob page, when user submits application, it was saved in localStorage.
Now this page reads those saved applications.*/
export default function AdminApplications() {
  const [applications, setApplicationsState] = useState([]);

  useEffect(() => {
    const allApps = getStoredApplications();
    setApplicationsState(allApps);
  }, []);

  const updateStatus = (id, status) => {
    if (status === 'Confirmed') {
      const proceed = window.confirm('Have you confirmed with the company owner?');
      if (!proceed) return;
    }

    const updated = applications.map((app) => (app.id === id ? { ...app, status } : app));
    setApplicationsState(updated);
    setStoredApplications(updated);
  };
//On the admin page, it shows when each user applied for a job.
  const formatDate = (iso) => { /*This function: Converts ISO date, Shows readable date*/
    if (!iso) return '-';
    const d = new Date(iso);
    return d.toLocaleDateString();
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h2>All Applications</h2>
          <p>Review applications submitted by users.</p>
        </div>
      </div>

      <div className="status-legend">
        <span className="status-legend-title">Status Legend:</span>
        <span className="status-pill badge-pending">Pending</span>
        <span className="status-pill badge-confirmed">Confirmed</span>
        <span className="status-pill badge-rejected">Rejected</span>
      </div>

      {applications.length === 0 ? (
        <div className="info-text">No applications submitted yet.</div>
      ) : (
        <div className="applications-list">
          {applications.map((app) => (
            <div key={app.id} className="application-card application-card--column">
              <div className="application-main">
                <div className="application-header">
                  <h3>{app.jobTitle}</h3>
                  <p className="job-company">{app.company}</p>
                </div>
                <div className="application-body">
                  <div className="application-row">
                    <span className="application-label">Name</span>
                    <span>{app.userName}</span>
                  </div>
                  <div className="application-row">
                    <span className="application-label">Email</span>
                    <span>{app.email}</span>
                  </div>
                  <div className="application-row">
                    <span className="application-label">Phone</span>
                    <span>{app.phone}</span>
                  </div>
                  <div className="application-row">
                    <span className="application-label">Applied On</span>
                    <span>{formatDate(app.appliedDate)}</span>
                  </div>
                  <div className="application-row">
                    <span className="application-label">Experience</span>
                    <span>{app.experience || '-'}</span>
                  </div>
                  <div className="application-row">
                    <span className="application-label">Resume</span>
                    <span className="application-resume">{app.resume}</span>
                  </div>
                </div>
              </div>
              
              <div className="application-actions">
                <span className={`badge badge-${app.status.toLowerCase()}`}>{app.status}</span>
                <div className="application-buttons">
                  <button
                    className="btn-primary small"
                    onClick={() => updateStatus(app.id, 'Confirmed')}
                    disabled={app.status === 'Confirmed'}
                  >
                    Confirm
                  </button>
                  <button
                    className="btn-secondary small"
                    onClick={() => updateStatus(app.id, 'Rejected')}
                    disabled={app.status === 'Rejected'}
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
