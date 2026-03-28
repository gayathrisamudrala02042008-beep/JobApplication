import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { getStoredApplications } from '../context/AuthContext.jsx';

export default function MyApplications() {
  const { currentUser } = useAuth();
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const allApps = getStoredApplications();
    const mine = allApps.filter((a) => a.userId === currentUser.id);
    setApplications(mine);
  }, [currentUser]);

  const formatDate = (iso) => {
    if (!iso) return '-';
    const d = new Date(iso);
    return d.toLocaleDateString();
  };

  const getStatusClass = (status) => {
    if (status === 'Confirmed') return 'badge-confirmed';
    if (status === 'Rejected') return 'badge-rejected';
    return 'badge-pending';
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h2>My Applications</h2>
          <p>Track the status of jobs you have applied for.</p>
        </div>
      </div>

      <div className="status-legend">
        <span className="status-legend-title">Status Legend:</span>
        <span className="status-pill badge-pending">Pending</span>
        <span className="status-pill badge-confirmed">Confirmed</span>
        <span className="status-pill badge-rejected">Rejected</span>
      </div>

      {applications.length === 0 ? (
        <div className="info-text">You have not applied for any jobs yet.</div>
      ) : (
        <div className="applications-list">
          {applications.map((app) => (
            <div key={app.id} className="application-card">
              <div>
                <h3>{app.jobTitle}</h3>
                <p className="job-company">{app.company}</p>
                <p className="application-date">Applied on: {formatDate(app.appliedDate)}</p>
              </div>
              <div className="application-meta">
                <span className={`badge ${getStatusClass(app.status)}`}>{app.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
