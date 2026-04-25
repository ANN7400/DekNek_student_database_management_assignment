import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import ProjectModal from '../components/ProjectModal';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const fetchProjects = useCallback(async () => {
    try {
      const res = await axios.get('/api/projects/mine');
      setProjects(res.data.projects);
    } catch (err) {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await axios.delete(`/api/projects/${id}`);
      setProjects(projects.filter(p => p._id !== id));
      toast.success('Project deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleSave = (project, isEdit) => {
    if (isEdit) {
      setProjects(projects.map(p => p._id === project._id ? project : p));
    } else {
      setProjects([project, ...projects]);
    }
    setModalOpen(false);
    setEditingProject(null);
  };

  const openEdit = (project) => {
    setEditingProject(project);
    setModalOpen(true);
  };

  const toggleFeatured = async (project) => {
    try {
      const res = await axios.put(`/api/projects/${project._id}`, { ...project, featured: !project.featured });
      setProjects(projects.map(p => p._id === project._id ? res.data.project : p));
      toast.success(res.data.project.featured ? '⭐ Marked as featured' : 'Removed from featured');
    } catch {
      toast.error('Failed to update');
    }
  };

  return (
    <div className="dashboard page-container">
      <div className="dash-header fade-up">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, <strong>{user?.name}</strong> 👋</p>
        </div>
        <div className="dash-actions">
          <Link to="/portfolio" className="btn btn-outline">View Portfolio ↗</Link>
          <button className="btn btn-primary" onClick={() => { setEditingProject(null); setModalOpen(true); }}>
            + Add Project
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row fade-up">
        {[
          { label: 'Total Projects', value: projects.length, icon: '📁' },
          { label: 'Featured', value: projects.filter(p => p.featured).length, icon: '⭐' },
          { label: 'Tech Tags', value: [...new Set(projects.flatMap(p => p.techStack))].length, icon: '🏷️' },
        ].map((s, i) => (
          <div className="stat-card card" key={i}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Projects */}
      <div className="section-header">
        <h2>Your Projects</h2>
        <span className="count-badge">{projects.length}</span>
      </div>

      {loading ? (
        <div className="spinner"></div>
      ) : projects.length === 0 ? (
        <div className="empty-state card">
          <div className="empty-icon">🚀</div>
          <h3>No projects yet</h3>
          <p>Add your first project to start building your portfolio</p>
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>Add Your First Project</button>
        </div>
      ) : (
        <div className="projects-grid fade-up">
          {projects.map(project => (
            <div key={project._id} className={`project-card card ${project.featured ? 'featured' : ''}`}>
              {project.featured && <span className="featured-badge">⭐ Featured</span>}
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.techStack.map(t => <span className="tag" key={t}>{t}</span>)}
              </div>
              <div className="project-links">
                {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">GitHub</a>}
                {project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">Live ↗</a>}
              </div>
              <div className="project-actions">
                <button className="btn btn-outline btn-sm" onClick={() => toggleFeatured(project)}>
                  {project.featured ? 'Unfeature' : '⭐ Feature'}
                </button>
                <button className="btn btn-outline btn-sm" onClick={() => openEdit(project)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(project._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <ProjectModal
          project={editingProject}
          onSave={handleSave}
          onClose={() => { setModalOpen(false); setEditingProject(null); }}
        />
      )}
    </div>
  );
}
