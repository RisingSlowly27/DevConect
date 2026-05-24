import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import { Save, Plus, X, User, Globe, MapPin, Briefcase, CheckCircle, ShieldAlert } from 'lucide-react';

const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 24} height={props.size || 24} fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
  </svg>
);

const Twitter = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 24} height={props.size || 24} fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const EditProfile = () => {
  const { profile, token, syncProfile, API_URL } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [website, setWebsite] = useState('');
  
  const [socialLinks, setSocialLinks] = useState({
    github: '',
    linkedin: '',
    twitter: '',
    portfolio: ''
  });

  // Skills state
  const [skills, setSkills] = useState([]);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState('Intermediate');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Hydrate fields once profile state is ready
  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setTitle(profile.title || '');
      setBio(profile.bio || '');
      setLocation(profile.location || '');
      setWebsite(profile.website || '');
      setSocialLinks({
        github: profile.socialLinks?.github || '',
        linkedin: profile.socialLinks?.linkedin || '',
        twitter: profile.socialLinks?.twitter || '',
        portfolio: profile.socialLinks?.portfolio || ''
      });
      setSkills(profile.skills || []);
    }
  }, [profile]);

  const handleSocialChange = (e) => {
    setSocialLinks({
      ...socialLinks,
      [e.target.name]: e.target.value
    });
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    // Check duplicate
    if (skills.some(s => s.name.toLowerCase() === newSkillName.trim().toLowerCase())) {
      setError('Skill already exists.');
      return;
    }

    setSkills([...skills, { name: newSkillName.trim(), level: newSkillLevel }]);
    setNewSkillName('');
    setError('');
  };

  const handleRemoveSkill = (skillIndex) => {
    setSkills(skills.filter((_, idx) => idx !== skillIndex));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');
    setError('');

    try {
      const response = await axios.put(
        `${API_URL}/profiles`,
        {
          name,
          title,
          bio,
          location,
          website,
          socialLinks,
          skills
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data) {
        setSuccess('Profile details saved successfully.');
        await syncProfile();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      }
    } catch (err) {
      console.error('Update profile error:', err);
      setError(err.response?.data?.message || 'Failed to save changes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section-padding" style={{ maxWidth: '800px' }}>
      <div className="glass-card" style={{ padding: '40px', borderRadius: 'var(--radius-lg)' }}>
        
        {/* Header */}
        <div style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '20px', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <User size={24} style={{ color: 'hsl(var(--primary))' }} />
            <span>Customize Developer Profile</span>
          </h2>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', marginTop: '6px' }}>
            Set your public presentation bio, social media tags, and customize your core technical skills.
          </p>
        </div>

        {/* Status Alerts */}
        {error && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid hsla(0, 84%, 60%, 0.2)',
            borderRadius: 'var(--radius-sm)',
            padding: '12px 16px',
            color: 'hsl(var(--status-danger))',
            fontSize: '0.85rem',
            marginBottom: '28px'
          }}>
            <ShieldAlert size={18} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid hsla(150, 84%, 53%, 0.2)',
            borderRadius: 'var(--radius-sm)',
            padding: '12px 16px',
            color: 'hsl(var(--primary))',
            fontSize: '0.85rem',
            marginBottom: '28px'
          }}>
            <CheckCircle size={18} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Core Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'hsl(var(--text-primary))' }}>1. General Specifications</h3>
            
            <div className="grid-2" style={{ gap: '20px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
                  <input
                    type="text"
                    className="form-input"
                    style={{ paddingLeft: '48px', width: '100%' }}
                    placeholder="Alan Turing"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Professional Title</label>
                <div style={{ position: 'relative' }}>
                  <Briefcase size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
                  <input
                    type="text"
                    className="form-input"
                    style={{ paddingLeft: '48px', width: '100%' }}
                    placeholder="Systems Architect / Fullstack Dev"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Location / Hub</label>
              <div style={{ position: 'relative' }}>
                <MapPin size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: '48px', width: '100%' }}
                  placeholder="San Francisco, CA"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Personal Website / Domain</label>
              <div style={{ position: 'relative' }}>
                <Globe size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
                <input
                  type="url"
                  className="form-input"
                  style={{ paddingLeft: '48px', width: '100%' }}
                  placeholder="https://mycode.dev"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Professional Bio</label>
              <textarea
                className="form-input"
                style={{ width: '100%', minHeight: '100px', resize: 'vertical' }}
                placeholder="Describe your background, code goals, and what you are building..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)' }} />

          {/* Custom Skills List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'hsl(var(--text-primary))' }}>2. Technical Competency Array</h3>
            
            {/* Add Skill Box */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <input
                type="text"
                className="form-input"
                style={{ flex: 1, minWidth: '200px' }}
                placeholder="GraphQL / Rust / Docker"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
              />
              <select
                className="form-input"
                style={{ width: '150px' }}
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(e.target.value)}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Expert">Expert</option>
              </select>
              <button
                type="button"
                onClick={handleAddSkill}
                className="btn-secondary"
                style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Plus size={16} />
                <span>Add Skill</span>
              </button>
            </div>

            {/* Display Skill Badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
              {skills.length === 0 ? (
                <div style={{ fontSize: '0.9rem', color: 'hsl(var(--text-muted))', fontStyle: 'italic' }}>
                  No skills connected. Add tags using the inputs above.
                </div>
              ) : (
                skills.map((skill, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border-light)',
                      borderRadius: '50px',
                      padding: '6px 14px',
                      fontSize: '0.85rem'
                    }}
                  >
                    <span style={{ fontWeight: 550 }}>{skill.name}</span>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: skill.level === 'Expert' ? 'hsl(var(--primary))' : skill.level === 'Intermediate' ? 'hsl(var(--secondary))' : 'hsl(var(--text-secondary))',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      padding: '2px 6px',
                      borderRadius: '4px'
                    }}>
                      {skill.level}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(index)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'hsl(var(--text-muted))',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        padding: 0
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'hsl(var(--status-danger))'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'hsl(var(--text-muted))'}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)' }} />

          {/* Social spec */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'hsl(var(--text-primary))' }}>3. Public Handles & Portfolios</h3>
            
            <div className="grid-2" style={{ gap: '20px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">GitHub URL</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
                  <input
                    type="url"
                    name="github"
                    className="form-input"
                    style={{ paddingLeft: '48px', width: '100%' }}
                    placeholder="https://github.com/myusername"
                    value={socialLinks.github}
                    onChange={handleSocialChange}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">LinkedIn URL</label>
                <div style={{ position: 'relative' }}>
                  <Linkedin size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
                  <input
                    type="url"
                    name="linkedin"
                    className="form-input"
                    style={{ paddingLeft: '48px', width: '100%' }}
                    placeholder="https://linkedin.com/in/myusername"
                    value={socialLinks.linkedin}
                    onChange={handleSocialChange}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Twitter / X URL</label>
                <div style={{ position: 'relative' }}>
                  <Twitter size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
                  <input
                    type="url"
                    name="twitter"
                    className="form-input"
                    style={{ paddingLeft: '48px', width: '100%' }}
                    placeholder="https://twitter.com/myusername"
                    value={socialLinks.twitter}
                    onChange={handleSocialChange}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Portfolio URL</label>
                <div style={{ position: 'relative' }}>
                  <Globe size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
                  <input
                    type="url"
                    name="portfolio"
                    className="form-input"
                    style={{ paddingLeft: '48px', width: '100%' }}
                    placeholder="https://mycode.dev"
                    value={socialLinks.portfolio}
                    onChange={handleSocialChange}
                  />
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '20px' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('/dashboard')}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Save size={18} />
              <span>{loading ? 'Saving adjustments...' : 'Save Profile Changes'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
