import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import { Search, Trophy, Flame, Award, Compass, Star, ExternalLink, MapPin } from 'lucide-react';

const Explore = () => {
  const { API_URL } = useAuth();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [skill, setSkill] = useState('');
  const [sort, setSort] = useState('score'); // 'score', 'streak', 'newest'
  const [error, setError] = useState('');

  const fetchProfiles = async () => {
    setLoading(true);
    try {
      let url = `${API_URL}/profiles?`;
      if (search) url += `search=${encodeURIComponent(search)}&`;
      if (skill) url += `skill=${encodeURIComponent(skill)}&`;
      if (sort === 'score') url += 'sort=score&';
      if (sort === 'streak') url += 'sort=streak&';
      if (sort === 'newest') url += 'sort=newest&';

      const res = await axios.get(url);
      setProfiles(res.data);
      setError('');
    } catch (err) {
      console.error('Failed to load developers directory:', err);
      setError('Unable to retrieve developer directory. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Debounced search trigger or standard submit trigger
  useEffect(() => {
    fetchProfiles();
  }, [sort, skill]); // Re-fetch immediately when filters or sorting options change

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProfiles();
  };

  // Select top 3 profiles as leaders if sorting by score
  const leaders = sort === 'score' && profiles.length > 0 ? profiles.slice(0, 3) : [];
  const listProfiles = sort === 'score' && profiles.length > 3 ? profiles.slice(3) : profiles;

  return (
    <div className="container section-padding" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Explore Developer Ecosystem</h2>
        <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '1.05rem', marginTop: '8px' }}>
          Query, filter, and discover engineering portfolios. Review unified statistics, streaks, and composite DevScores.
        </p>
      </div>

      {/* Filter and Query Console */}
      <div className="glass-card" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          
          {/* Search bar */}
          <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
            <Search size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '48px', width: '100%', padding: '12px 16px 12px 48px' }}
              placeholder="Search by name, handle, title, bio..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Skill Filter input */}
          <input
            type="text"
            className="form-input"
            style={{ width: '180px' }}
            placeholder="Filter skill e.g. React"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />

          {/* Sort By Dropdown */}
          <select
            className="form-input"
            style={{ width: '160px' }}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="score">DevScore (High)</option>
            <option value="streak">Coding Streak</option>
            <option value="newest">Newest Members</option>
          </select>

          <button type="submit" className="btn-primary" style={{ padding: '12px 24px' }}>
            Search
          </button>
        </form>
      </div>

      {/* Leaderboard Podiums (Only when sorted by score & no searches active) */}
      {leaders.length > 0 && !search && !skill && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trophy size={20} style={{ color: 'hsl(var(--status-warning))' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Ecosystem Leaders Podiums</h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px'
          }}>
            {leaders.map((leader, index) => {
              const podiumColors = ['#f59e0b', '#94a3b8', '#b45309']; // Gold, Silver, Bronze
              return (
                <div key={leader._id} className="glass-card" style={{
                  padding: '28px',
                  borderTop: `4px solid ${podiumColors[index]}`,
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '-15px',
                    right: '-10px',
                    fontSize: '6rem',
                    fontWeight: 900,
                    color: 'rgba(255, 255, 255, 0.02)',
                    lineHeight: 1,
                    zIndex: 0
                  }}>
                    #{index + 1}
                  </div>

                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '12px' }}>
                    <img
                      src={leader.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${leader.username}`}
                      alt="avatar"
                      style={{ width: '64px', height: '64px', borderRadius: '50%', border: `2px solid ${podiumColors[index]}`, backgroundColor: 'rgba(255,255,255,0.03)' }}
                    />
                    <div>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{leader.name || leader.username}</h4>
                      <p style={{ fontSize: '0.8rem', color: podiumColors[index], fontWeight: 600, textTransform: 'uppercase', marginTop: '2px' }}>
                        {index === 0 ? '🏆 Ecosystem Champion' : index === 1 ? '🥈 Runner Up' : '🥉 Third Place'}
                      </p>
                    </div>

                    <div style={{ margin: '8px 0', display: 'flex', gap: '16px' }}>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', fontWeight: 600 }}>DevScore</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{leader.devScore}</div>
                      </div>
                      <div style={{ borderLeft: '1px solid var(--border-light)', paddingLeft: '16px' }}>
                        <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', fontWeight: 600 }}>Streak</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'hsl(var(--secondary))' }}>{leader.streak?.current || 0}d</div>
                      </div>
                    </div>

                    <Link to={`/profile/${leader.username}`} className="btn-secondary" style={{ width: '100%', justifyContent: 'center', padding: '6px 12px', fontSize: '0.8rem' }}>
                      View Portfolio
                      <ExternalLink size={12} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Primary Dev List / Leaderboard Table */}
      <div className="glass-card" style={{ padding: '32px', borderRadius: 'var(--radius-lg)' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Compass size={20} style={{ color: 'hsl(var(--primary))' }} />
          <span>Developer Listings</span>
        </h3>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'hsl(var(--primary))', fontFamily: 'var(--font-mono)' }}>
            Polling DevConnect directory...
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'hsl(var(--status-danger))' }}>
            {error}
          </div>
        ) : profiles.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'hsl(var(--text-muted))', fontStyle: 'italic' }}>
            No developers matched the filter criteria.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {profiles.map((dev, idx) => {
              const globalIndex = sort === 'score' && !search && !skill ? idx + 1 : null;
              return (
                <div
                  key={dev._id}
                  className="glass-card nav-item-link"
                  style={{
                    padding: '20px 24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '20px',
                    backgroundColor: 'rgba(255,255,255,0.01)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: '240px' }}>
                    {globalIndex && (
                      <span style={{
                        fontSize: '1.1rem',
                        fontWeight: 800,
                        color: globalIndex <= 3 ? 'hsl(var(--primary))' : 'hsl(var(--text-muted))',
                        width: '24px'
                      }}>
                        {globalIndex}
                      </span>
                    )}
                    <img
                      src={dev.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${dev.username}`}
                      alt="avatar"
                      style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-light)' }}
                    />
                    <div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{dev.name || dev.username}</h4>
                      <p style={{ color: 'hsl(var(--primary))', fontSize: '0.85rem', fontWeight: 600 }}>{dev.title}</p>
                      {dev.location && (
                        <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                          <MapPin size={10} />
                          <span>{dev.location}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Skills tags preview */}
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', flex: 1, minWidth: '200px', justifyContent: 'center' }}>
                    {dev.skills?.slice(0, 3).map((sk, sIdx) => (
                      <span
                        key={sIdx}
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          padding: '3px 8px',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(255,255,255,0.03)',
                          border: '1px solid var(--border-light)',
                          color: 'hsl(var(--text-secondary))'
                        }}
                      >
                        {sk.name}
                      </span>
                    ))}
                    {dev.skills?.length > 3 && (
                      <span style={{ fontSize: '0.7rem', color: 'hsl(var(--text-muted))', alignSelf: 'center' }}>+{dev.skills.length - 3} more</span>
                    )}
                  </div>

                  {/* Metrics preview */}
                  <div style={{ display: 'flex', gap: '24px', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '0.7rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', fontWeight: 600 }}>Streak</div>
                      <div style={{ fontSize: '1rem', fontWeight: 750, color: 'hsl(var(--secondary))', display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <Flame size={12} />
                        <span>{dev.streak?.current || 0}d</span>
                      </div>
                    </div>

                    <div style={{ textAlign: 'center', borderLeft: '1px solid var(--border-light)', paddingLeft: '20px' }}>
                      <div style={{ fontSize: '0.7rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', fontWeight: 600 }}>DevScore</div>
                      <div style={{ fontSize: '1.15rem', fontWeight: 800 }}>{dev.devScore}</div>
                    </div>

                    <Link to={`/profile/${dev.username}`} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem', display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
                      <span>Portfolio</span>
                      <ExternalLink size={12} />
                    </Link>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};

export default Explore;
