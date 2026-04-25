import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Portfolio.css';

export default function Portfolio() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    axios.get(`/api/projects/user/${user._id}`)
      .then(res => setProjects(res.data.projects))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return null;

  const featured = projects.filter(p => p.featured);
  const rest = projects.filter(p => !p.featured);

  return (
    <div className="portfolio-page">
      {/* Hero */}
      <div className="portfolio-hero">
        <div className="portfolio-hero-bg"></div>
        <div className="page-container portfolio-hero-content fade-up">
          <div className="portfolio-avatar">{user.name?.[0]?.toUpperCase()}</div>
          <h1 className="portfolio-name">{user.name}</h1>
          <p className="portfolio-title">{user.title || 'Developer'}</p>
          {user.location && <p className="portfolio-location">📍 {user.location}</p>}
          {user.bio && <p className="portfolio-bio">{user.bio}</p>}
          <div className="portfolio-links">
            {user.github && <a href={user.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">GitHub</a>}
            {user.linkedin && <a href={user.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">LinkedIn</a>}
            {user.website && <a href={user.website} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">Website ↗</a>}
          </div>
          {user.skills?.length > 0 && (
            <div className="skills-section">
              <p className="skills-label">Skills</p>
              <div className="skills-list">{user.skills.map(s => <span className="tag" key={s}>{s}</span>)}</div>
            </div>
          )}
        </div>
      </div>

      <div className="page-container portfolio-body">
        {loading ? (
          <div className="spinner"></div>
        ) : projects.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
            <p style={{ fontSize: '40px' }}>🚀</p>
            <h3 style={{ marginTop: '16px' }}>No projects yet</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Head to the Dashboard to add your first project.</p>
          </div>
        ) : (
          <>
            {featured.length > 0 && (
              <section className="portfolio-section">
                <h2 className="section-title">Featured Projects</h2>
                <div className="featured-grid">
                  {featured.map(p => <ProjectCard key={p._id} project={p} featured />)}
                </div>
              </section>
            )}
            {rest.length > 0 && (
              <section className="portfolio-section">
                <h2 className="section-title">All Projects</h2>
                <div className="projects-grid-pub">
                  {rest.map(p => <ProjectCard key={p._id} project={p} />)}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, featured }) {
  return (
    <div className={`pub-project-card card ${featured ? 'pub-featured' : ''}`}>
      {project.imageUrl && <img src={project.imageUrl} alt={project.title} className="project-img" onError={e => e.target.style.display = 'none'} />}
      <div className="pub-project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">{project.techStack.map(t => <span className="tag" key={t}>{t}</span>)}</div>
        <div className="project-links">
          {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">GitHub →</a>}
          {project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">Live Demo ↗</a>}
        </div>
      </div>
    </div>
  );
}
