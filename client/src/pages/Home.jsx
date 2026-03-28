import React from 'react';

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-overlay" />
        <div className="home-content">
          <h1>Find Your Next Great IT Role</h1>
          <p>
            Discover curated opportunities across top tech companies. Sign up as a user to explore jobs or login as
            admin to manage postings.
          </p>
          <div className="home-stats">
            <div>
              <h2>50+</h2>
              <span>Live IT Jobs</span>
            </div>
            <div>
              <h2>20+</h2>
              <span>Hiring Partners</span>
            </div>
            <div>
              <h2>100%</h2>
              <span>Free to use</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-container why-choose-us">
        <div className="page-header">
          <div>
            <h2>Why Choose Our Job Portal?</h2>
            <p>Built for modern IT talent and teams.</p>
          </div>
        </div>
        <div className="why-grid">
          <article className="why-card">
            <h3>Curated Tech Roles</h3>
            <p>
              We focus exclusively on IT and technology positions so you see roles that match your skills and interests.
            </p>
          </article>
          <article className="why-card">
            <h3>Transparent Application Tracking</h3>
            <p>
              Track every application, see real-time status updates from admins, and stay informed at every step.
            </p>
          </article>
          <article className="why-card">
            <h3>Simple Admin Management</h3>
            <p>
              Admins can manage jobs and applications from a single dashboard with clean, intuitive controls.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
