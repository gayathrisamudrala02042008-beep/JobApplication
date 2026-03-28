import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getStoredApplications, setStoredApplications } from '../context/AuthContext.jsx';

const API_URL = 'http://localhost:3001/jobs';

export default function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();  //This gives the logged-in user details:
  const [job, setJob] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    resume: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {  /*When currentUser changes: Automatically fills:name,email. So user doesn’t need to type again.*/
    if (currentUser) {
      setForm((prev) => ({
        ...prev,
        name: currentUser.name,
        email: currentUser.email
      }));
    }
  }, [currentUser]);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error('Failed to fetch job');
        const data = await res.json();
        setJob(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {  //This updates form dynamically when user types
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.phone || !form.experience || !form.resume) {
      setError('Please fill all fields');
      return;
    }

    const existingApps = getStoredApplications();  //Fetch old applications from localStorage.
    const now = new Date();
    const newApp = {   //Create New Application Object
      id: Date.now(),
      jobId: Number(id),
      jobTitle: job.title,
      company: job.company,
      userId: currentUser.id,
      userName: currentUser.name,
      email: form.email,
      phone: form.phone,
      experience: form.experience,
      resume: form.resume,
      status: 'Pending',
      appliedDate: now.toISOString()
    };
    setStoredApplications([...existingApps, newApp]);
    navigate('/success', { state: { message: 'Application submitted successfully' } });
  };

  if (!job) {
    return (
      <section className="page-container">
        {error ? <div className="alert-error">{error}</div> : <div className="info-text">Loading job...</div>}
      </section>
    );
  }

  return (
    <section className="page-container">
      <div className="form-layout">
        <div className="form-layout-main">
          <h2>Apply for {job.title}</h2>
          <p className="job-company">{job.company}</p>
          {error && <div className="alert-error">{error}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Name</label>
              <input name="name" value={form.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Experience</label>
              <input
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="e.g. 2 years in React, Node.js"
              />
            </div>
            <div className="form-group">
              <label>Resume / Profile Summary</label>
              <textarea
                name="resume"
                rows={4}
                value={form.resume}
                onChange={handleChange}
                placeholder="Paste your resume text or a brief profile summary"
              />
            </div>
            <button type="submit" className="btn-primary full-width">
              Submit Application
            </button>
          </form>
        </div>

        <aside className="form-layout-aside">
          <h3>Job Summary</h3>
          <p>
            <strong>Location:</strong> {job.location}
          </p>
          <p>
            <strong>Salary:</strong> {job.salary}
          </p>
          <p>
            <strong>Experience:</strong> {job.experience}
          </p>
        </aside>
      </div>
    </section>
  );
}
