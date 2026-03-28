import React, { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3001/jobs';

const emptyJob = {
  title: '',
  company: '',
  location: '',
  salary: '',
  experience: '',
  description: '',
  image: ''
};

export default function AdminDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingJob, setEditingJob] = useState(null);
  const [form, setForm] = useState(emptyJob);

  const loadJobs = async () => {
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

  useEffect(() => {  /*Runs only once when component loads.So admin sees existing jobs immediately.*/
    loadJobs();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (job) => {/*when edit button clicks Now admin can update values.*/
    setEditingJob(job);
    setForm({
      title: job.title,
      company: job.company,
      location: job.location,
      salary: job.salary,
      experience: job.experience,
      description: job.description,
      image: job.image
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete job');
      await loadJobs();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const method = editingJob ? 'PUT' : 'POST';  /*If editing: Use PUT (update),If not editing: Use POST (create new job)*/
    const url = editingJob ? `${API_URL}/${editingJob.id}` : API_URL;

    try {
      const res = await fetch(url, {
        method,       /*Sends form data to server.*/
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error('Failed to save job');
      setForm(emptyJob);
      setEditingJob(null);
      await loadJobs();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingJob(null);
    setForm(emptyJob);
  };

  return (
    <section className="admin-layout">
      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <p>Manage job postings and review applications.</p>
        <ul className="admin-sidebar-menu">
          <li className="active">Jobs</li>
          <li>Applications (see top navigation)</li>
        </ul>
      </aside>

      <div className="admin-main">
        <div className="page-header">
          <div>
            <h2>{editingJob ? 'Edit Job' : 'Add New Job'}</h2>
            <p>Use the form below to create or update job postings.</p>
          </div>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-row">
            <div className="form-group">
              <label>Title</label>
              <input name="title" value={form.title} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Company</label>
              <input name="company" value={form.company} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Location</label>
              <input name="location" value={form.location} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Salary</label>
              <input name="salary" value={form.salary} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Experience</label>
              <input name="experience" value={form.experience} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input name="image" value={form.image} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              required
            />
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="btn-primary">
              {editingJob ? 'Update Job' : 'Add Job'}
            </button>
            {editingJob && (
              <button type="button" className="btn-secondary" onClick={handleCancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="page-header">
          <div>
            <h2>Existing Jobs</h2>
          </div>
        </div>

        {loading ? (
          <div className="info-text">Loading jobs...</div>
        ) : (
          <div className="job-grid">
            {jobs.map((job) => (
              <article key={job.id} className="job-card">
                <div className="job-card-header">
                  <img src={job.image} alt={job.company} className="job-card-image" />
                  <div>
                    <h3>{job.title}</h3>
                    <p className="job-company">{job.company}</p>
                    <p className="job-location">{job.location}</p>
                  </div>
                </div>
                <p className="job-salary">{job.salary}</p>
                <p className="job-experience">Experience: {job.experience}</p>
                <div className="job-card-footer">
                  <button className="btn-outline small" onClick={() => handleEdit(job)}>
                    Edit
                  </button>
                  <button className="btn-secondary small" onClick={() => handleDelete(job.id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
