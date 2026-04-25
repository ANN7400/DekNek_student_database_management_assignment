import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="orb orb1"></div>
          <div className="orb orb2"></div>
          <div className="grid-overlay"></div>
        </div>
        <div className="hero-content page-container fade-up">
          <div className="hero-badge">✦ Open to Opportunities</div>
          <h1 className="hero-title">
            Build your <em>developer</em><br />portfolio that stands out
          </h1>
          <p className="hero-desc">
            Showcase your projects, skills, and story in one beautiful place.
            Designed for students and developers who want to make an impression.
          </p>
          <div className="hero-actions">
            {user ? (
              <Link to="/dashboard" className="btn btn-primary">Go to Dashboard →</Link>
            ) : (
              <>
                <Link to="/signup" className="btn btn-primary">Create Your Portfolio</Link>
                <Link to="/login" className="btn btn-outline">Sign In</Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features page-container">
        <h2 className="section-title" style={{ textAlign: 'center' }}>Everything you need</h2>
        <p className="section-subtitle" style={{ textAlign: 'center' }}>A complete platform to showcase your developer journey</p>
        <div className="features-grid">
          {[
            { icon: '🔐', title: 'Secure Auth', desc: 'JWT-based login & signup with bcrypt password hashing.' },
            { icon: '🗄️', title: 'MongoDB Backend', desc: 'All your data safely stored and managed in the cloud.' },
            { icon: '📁', title: 'Project Showcase', desc: 'Add, edit, and highlight your best projects with tech stacks.' },
            { icon: '👤', title: 'Public Portfolio', desc: 'Share your portfolio link with recruiters and the world.' },
            { icon: '⚡', title: 'Fast & Modern', desc: 'Built with React 18, Express 4, and MongoDB for best performance.' },
            { icon: '📱', title: 'Fully Responsive', desc: 'Looks great on every device — phone, tablet, or desktop.' },
          ].map((f, i) => (
            <div className="feature-card card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section page-container">
        <div className="cta-box card">
          <h2>Ready to get noticed?</h2>
          <p>Join students and developers who built their portfolios with us.</p>
          {!user && <Link to="/signup" className="btn btn-primary">Start Building — It's Free</Link>}
        </div>
      </section>

      <footer className="footer">
        <p>Built with ❤️ using the MERN Stack &nbsp;·&nbsp; React · Node.js · Express · MongoDB</p>
      </footer>
    </div>
  );
}
