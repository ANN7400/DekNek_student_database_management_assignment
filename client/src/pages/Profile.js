import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Profile.css';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    title: user?.title || '',
    bio: user?.bio || '',
    location: user?.location || '',
    github: user?.github || '',
    linkedin: user?.linkedin || '',
    website: user?.website || '',
    skills: user?.skills?.join(', ') || '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile({
        ...form,
        skills: form.skills.split(',').map(s => s.trim()).filter(Boolean)
      });
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page page-container">
      <div className="profile-header fade-up">
        <div className="profile-avatar-lg">{user?.name?.[0]?.toUpperCase()}</div>
        <div>
          <h1>Edit Profile</h1>
          <p style={{ color: 'var(--text-muted)' }}>Update your public portfolio information</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="profile-form fade-up">
        <div className="profile-section card">
          <h3>Basic Info</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" />
            </div>
            <div className="form-group">
              <label>Title / Role</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="Full Stack Developer" />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input name="location" value={form.location} onChange={handleChange} placeholder="Mumbai, India" />
            </div>
          </div>
          <div className="form-group" style={{ marginTop: '20px' }}>
            <label>Bio</label>
            <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Tell recruiters about yourself..." rows={4} />
          </div>
        </div>

        <div className="profile-section card">
          <h3>Skills</h3>
          <div className="form-group">
            <label>Skills (comma-separated)</label>
            <input name="skills" value={form.skills} onChange={handleChange} placeholder="React, Node.js, Python, MongoDB, Git..." />
          </div>
          {form.skills && (
            <div className="skills-preview">
              {form.skills.split(',').map(s => s.trim()).filter(Boolean).map(s => (
                <span className="tag" key={s}>{s}</span>
              ))}
            </div>
          )}
        </div>

        <div className="profile-section card">
          <h3>Social Links</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>GitHub URL</label>
              <input name="github" value={form.github} onChange={handleChange} placeholder="https://github.com/username" />
            </div>
            <div className="form-group">
              <label>LinkedIn URL</label>
              <input name="linkedin" value={form.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/username" />
            </div>
            <div className="form-group">
              <label>Personal Website</label>
              <input name="website" value={form.website} onChange={handleChange} placeholder="https://yoursite.com" />
            </div>
          </div>
        </div>

        <div className="profile-footer">
          <div className="account-info">
            <span>📧</span>
            <span style={{ color: 'var(--text-muted)' }}>Account email: <strong style={{ color: 'var(--text)' }}>{user?.email}</strong></span>
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
