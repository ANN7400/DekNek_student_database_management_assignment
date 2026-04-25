import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import './ProjectModal.css';

export default function ProjectModal({ project, onSave, onClose }) {
  const isEdit = !!project;
  const [form, setForm] = useState({
    title: project?.title || '',
    description: project?.description || '',
    techStack: project?.techStack?.join(', ') || '',
    githubLink: project?.githubLink || '',
    liveLink: project?.liveLink || '',
    imageUrl: project?.imageUrl || '',
    featured: project?.featured || false,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      ...form,
      techStack: form.techStack.split(',').map(t => t.trim()).filter(Boolean)
    };
    try {
      let res;
      if (isEdit) {
        res = await axios.put(`/api/projects/${project._id}`, payload);
      } else {
        res = await axios.post('/api/projects', payload);
      }
      toast.success(isEdit ? 'Project updated!' : 'Project added!');
      onSave(res.data.project, isEdit);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box card fade-up">
        <div className="modal-header">
          <h2>{isEdit ? 'Edit Project' : 'Add New Project'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Project Title *</label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="My Awesome Project" required />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe what this project does..." required rows={4} />
          </div>

          <div className="form-group">
            <label>Tech Stack (comma-separated)</label>
            <input name="techStack" value={form.techStack} onChange={handleChange} placeholder="React, Node.js, MongoDB" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>GitHub Link</label>
              <input name="githubLink" value={form.githubLink} onChange={handleChange} placeholder="https://github.com/..." />
            </div>
            <div className="form-group">
              <label>Live Demo Link</label>
              <input name="liveLink" value={form.liveLink} onChange={handleChange} placeholder="https://myproject.vercel.app" />
            </div>
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://..." />
          </div>

          <label className="checkbox-row">
            <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} />
            <span>Mark as Featured Project ⭐</span>
          </label>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : isEdit ? 'Update Project' : 'Add Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
