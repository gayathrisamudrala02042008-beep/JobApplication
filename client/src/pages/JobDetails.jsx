import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = 'http://localhost:3001/jobs';

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error('Failed to fetch job');
        const data = await res.json();
        setJob(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <section className="page-container">
        <div className="info-text">Loading job...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page-container">
        <div className="alert-error">{error}</div>
      </section>
    );
  }

  if (!job) {
    return (
      <section className="page-container">
        <div className="info-text">Job not found.</div>
      </section>
    );
  }

  return (
    <section className="page-container">
      <div className="job-details">
        <div className="job-details-header">
          <img src={job.image} alt={job.company} className="job-details-image" />
          <div>
            <h2>{job.title}</h2>
            <p className="job-company">{job.company}</p>
            <p className="job-location">{job.location}</p>
            <p className="job-salary">{job.salary}</p>
            <p className="job-experience">Experience: {job.experience}</p>
          </div>
        </div>

        <div className="job-details-body">
          <h3>Job Description</h3>
          <p>{job.description}</p>
        </div>

        <div className="job-details-actions">
          <Link to={`/apply/${job.id}`} className="btn-primary">
            Apply Now
          </Link>
          <Link to="/joblist" className="btn-outline">
            Back to Jobs
          </Link>
        </div>
      </div>
    </section>
  );
}
