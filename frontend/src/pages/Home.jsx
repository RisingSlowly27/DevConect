import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Terminal, ArrowRight, Flame, Globe, LineChart, Code, Award, Users } from 'lucide-react';

const Github = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 24} height={props.size || 24} fill="currentColor" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const Home = () => {
  const { user } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Hero Section */}
      <section className="section-padding" style={{ position: 'relative', overflow: 'hidden', borderBottom: '1px solid var(--border-light)' }}>
        {/* Abstract Background Gradients */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, hsla(217, 91%, 60%, 0.15) 0%, transparent 70%)',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, hsla(150, 84%, 53%, 0.1) 0%, transparent 70%)',
          zIndex: 0
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '900px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-light)',
            padding: '6px 16px',
            borderRadius: '50px',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: 'hsl(var(--text-secondary))',
            marginBottom: '28px'
          }}>
            <Terminal size={14} style={{ color: 'hsl(var(--primary))' }} />
            <span>Consolidating GitHub, LeetCode & Codeforces</span>
          </div>

          <h1 style={{ fontSize: 'calc(2rem + 2vw)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.035em', marginBottom: '24px' }}>
            The Developer <span className="text-gradient-emerald-blue">Analytics</span> & <span className="text-gradient-purple-pink">Consistency</span> Hub
          </h1>

          <p style={{ fontSize: 'calc(1rem + 0.15vw)', color: 'hsl(var(--text-secondary))', maxWidth: '700px', margin: '0 auto 40px auto', fontWeight: 400 }}>
            Connect your coding profiles, aggregate commits, calculate your composite DevScore, track streaks, and present a verified growth portfolio.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {user ? (
              <Link to="/dashboard" className="btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
                Go to Dashboard
                <ArrowRight size={18} />
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
                  Get Started Free
                  <ArrowRight size={18} />
                </Link>
                <Link to="/explore" className="btn-secondary" style={{ padding: '13px 28px', fontSize: '1rem' }}>
                  Explore Developers
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Platform Features Grid */}
      <section className="section-padding" style={{ backgroundColor: 'rgba(255, 255, 255, 0.01)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px' }}>Consolidated Engineering Indicators</h2>
            <p style={{ color: 'hsl(var(--text-secondary))', maxWidth: '600px', margin: '0 auto' }}>
              We compile your technical activities across primary platforms into a clean, unified dashboard.
            </p>
          </div>

          <div className="grid-3">
            {/* Feature 1 */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(16, 185, 129, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'hsl(var(--primary))',
                marginBottom: '20px'
              }}>
                <Github size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>Platform Integrations</h3>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.95rem' }}>
                Seamless connection with GitHub, LeetCode, and Codeforces handles. Automatically fetches public statistics, star weights, solved items, and rating points.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(59, 130, 246, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'hsl(var(--secondary))',
                marginBottom: '20px'
              }}>
                <Flame size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>Consistency Tracking</h3>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.95rem' }}>
                Generates a unified active coding heatmap combining commits and solves. Evaluates daily coding streaks and provides gamified consistency trophies.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(139, 92, 246, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'hsl(var(--tertiary))',
                marginBottom: '20px'
              }}>
                <LineChart size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px' }}>Visual Progression</h3>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.95rem' }}>
                Draws dynamic progression timelines, interactive skill distribution radar charts, and language composition breakdowns using SVG graphs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Live Stats */}
      <section className="section-padding" style={{ borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="glass-card" style={{
            background: 'linear-gradient(135deg, rgba(18, 24, 36, 0.7) 0%, rgba(9, 13, 22, 0.7) 100%)',
            padding: '50px',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: '40px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <Users size={32} style={{ color: 'hsl(var(--primary))', marginBottom: '12px' }} />
              <div style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}>12K+</div>
              <div style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', marginTop: '4px', fontWeight: 500 }}>Active Developers</div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <Code size={32} style={{ color: 'hsl(var(--secondary))', marginBottom: '12px' }} />
              <div style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}>4.8M+</div>
              <div style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', marginTop: '4px', fontWeight: 500 }}>Integrated Commits</div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <Award size={32} style={{ color: 'hsl(var(--tertiary))', marginBottom: '12px' }} />
              <div style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}>180K+</div>
              <div style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', marginTop: '4px', fontWeight: 500 }}>Earned Badges</div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <Globe size={32} style={{ color: 'hsl(var(--accent-pink))', marginBottom: '12px' }} />
              <div style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}>100%</div>
              <div style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', marginTop: '4px', fontWeight: 500 }}>Verified Analytics</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 0', borderTop: '1px solid var(--border-light)', backgroundColor: '#060910' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: 'hsl(var(--text-muted))' }}>
            &copy; {new Date().getFullYear()} DevConnect Inc. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px', fontSize: '0.85rem', color: 'hsl(var(--text-secondary))' }}>
            <Link to="/explore" style={{ hover: { color: 'hsl(var(--primary))' } }}>Directory</Link>
            <a href="#">Documentation</a>
            <a href="#">API Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
