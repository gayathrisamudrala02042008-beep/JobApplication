import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const API_URL = 'http://localhost:3001/jobs';

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState({ title: '', location: '' });
  const location = useLocation();

  // Load search from URL params once
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const role = params.get('role') || '';
    const loc = params.get('location') || '';
    setSearch({ title: role, location: loc });
  }, [location.search]);

  // Fetch jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('Failed to fetch jobs');
        const data = await res.json();
        setJobs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // Filter jobs based on title and location dynamically
  /*useMemo-compute a value (filteredJobs) only when dependencies change, instead of on every render.
  Dependencies [jobs, search] → filteredJobs will recompute only if jobs array or search object changes.
  “We use useMemo to efficiently filter jobs based on search inputs, recomputing only when jobs or search changes.”*/
  const filteredJobs = useMemo(() => {
    if (!jobs.length) return [];
    return jobs.filter((job) => {
      const titleMatch = job.title.toLowerCase().includes(search.title.toLowerCase());
      const locationMatch = job.location.toLowerCase().includes(search.location.toLowerCase());
      return titleMatch && locationMatch;
    });
  }, [jobs, search]);

  /*setSearch(prev => {...})-	Update state while keeping other fields unchanged
[name]: value	Dynamic key, updates correct field in object
...prev → copy all previous key-value pairs (title: "Developer", location: '')

[name]: value → overwrite only the field that changed (location: "Bangalore")

Result: previous fields stay intact.*/
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearch((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h2>Available Jobs</h2>
          <p>Search by title and location to find the right fit.</p>
        </div>
      </div>

      <div className="filters-row">
        <input
          name="title"
          value={search.title}
          onChange={handleChange}
          placeholder="Search by job title"
        />
        <input
          name="location"
          value={search.location}
          onChange={handleChange}
          placeholder="Search by location"
        />
      </div>

      {loading && <div className="info-text">Loading jobs...</div>}
      {error && <div className="alert-error">{error}</div>}

      <div className="job-grid">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <article key={job.id} className="job-card">
              <div className="job-card-header">
                <img src={job.image} alt={job.company} className="job-card-image" />
                <div>
                  <h3>{job.title}</h3>
                  <p className="job-company">{job.company}</p>
                  <p className="job-location">{job.location}</p>
                </div>
              </div>
             
              <div className="job-card-footer">
                <Link to={`/job/${job.id}`} className="btn-outline small">
                  View Details
                </Link>
              </div>
            </article>
          ))
        ) : (
          <div className="info-text">No jobs found matching your search.</div>
        )}
      </div>
    </section>
  );
}