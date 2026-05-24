import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import ContributionHeatmap from '../components/ContributionHeatmap.jsx';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, AreaChart, Area, XAxis, YAxis, Tooltip as ChartTooltip, PieChart, Pie, Cell } from 'recharts';
import { RefreshCw, Flame, Award, ExternalLink, Calendar, Code2, AlertCircle, Compass, CheckCircle } from 'lucide-react';

const Github = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 24} height={props.size || 24} fill="currentColor" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const Dashboard = () => {
  const { profile, token, syncProfile, getAuthHeaders, API_URL } = useAuth();
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState('');
  const [syncSuccess, setSyncSuccess] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    setSyncMsg('Contacting third-party endpoints...');
    setSyncSuccess(false);
    
    try {
      const res = await axios.post(`${API_URL}/integrations/sync`, {}, getAuthHeaders());
      if (res.data) {
        setSyncSuccess(true);
        setSyncMsg('Telemetry dashboard synchronized successfully.');
        await syncProfile();
      }
    } catch (err) {
      console.error('Synchronization failed:', err);
      setSyncMsg(err.response?.data?.message || 'Sync failed due to an API timeout.');
    } finally {
      setSyncing(false);
      setTimeout(() => {
        setSyncMsg('');
      }, 3000);
    }
  };

  // 1. Radar Chart Setup (Skills Distribution)
  const skillsData = profile?.skills?.length > 0
    ? profile.skills.map(s => ({
        subject: s.name,
        level: s.level === 'Expert' ? 100 : s.level === 'Intermediate' ? 66 : 33,
        fullMark: 100
      }))
    : [
        { subject: 'Coding', level: 60, fullMark: 100 },
        { subject: 'Frameworks', level: 50, fullMark: 100 },
        { subject: 'Database', level: 40, fullMark: 100 },
        { subject: 'Algorithms', level: 50, fullMark: 100 },
        { subject: 'DevOps', level: 30, fullMark: 100 }
      ];

  // 2. Line/Area Chart Setup (Activity Timeline)
  const activityTimeline = profile?.activityHistory?.length > 0
    ? profile.activityHistory.slice(-30).map(day => ({
        date: day.date.split('-').slice(1).join('/'), // format as MM/DD
        commits: day.commits || 0,
        solved: day.leetcodeSubmissions || 0,
        activity: day.totalActivity || 0
      }))
    : Array.from({ length: 30 }).map((_, i) => ({
        date: `Day ${i+1}`,
        activity: Math.floor(Math.random() * 8)
      }));

  // 3. Language Pie Chart Setup
  const langData = profile?.metrics?.github?.languages?.length > 0
    ? profile.metrics.github.languages.slice(0, 5)
    : [
        { name: 'JavaScript', percentage: 50 },
        { name: 'HTML/CSS', percentage: 30 },
        { name: 'React', percentage: 20 }
      ];

  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

  // LeetCode solved breakdown data
  const leetcodeBreakdown = profile?.metrics?.leetcode
    ? [
        { name: 'Easy', count: profile.metrics.leetcode.easySolved, color: '#10b981' },
        { name: 'Medium', count: profile.metrics.leetcode.mediumSolved, color: '#3b82f6' },
        { name: 'Hard', count: profile.metrics.leetcode.hardSolved, color: '#ec4899' }
      ]
    : [];

  const isAnyPlatformConnected = 
    profile?.integrations?.github?.connected || 
    profile?.integrations?.leetcode?.connected || 
    profile?.integrations?.codeforces?.connected;

  return (
    <div className="container section-padding" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* 1. Header Profile Banner */}
      <div className="glass-card" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <img
            src={profile?.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${profile?.username}`}
            alt="avatar"
            style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)', border: '2px solid var(--border-light)' }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{profile?.name || profile?.username}</h2>
              <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))', fontFamily: 'var(--font-mono)' }}>@{profile?.username}</span>
            </div>
            <p style={{ color: 'hsl(var(--primary))', fontSize: '1rem', fontWeight: 600, marginTop: '2px' }}>{profile?.title}</p>
            <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem', marginTop: '6px', maxWidth: '550px' }}>{profile?.bio || 'No developer bio written yet.'}</p>
          </div>
        </div>

        {/* Sync Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/edit-profile" className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              Edit Profile
            </Link>
            <button
              onClick={handleSync}
              className="btn-primary"
              disabled={syncing || !isAnyPlatformConnected}
              style={{ padding: '8px 16px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <RefreshCw size={14} className={syncing ? 'glow-active' : ''} style={{ animation: syncing ? 'spin 1.5s linear infinite' : 'none' }} />
              <span>{syncing ? 'Syncing...' : 'Sync Telemetry'}</span>
            </button>
          </div>
          {syncMsg && (
            <span style={{ fontSize: '0.8rem', color: syncSuccess ? 'hsl(var(--primary))' : 'hsl(var(--text-muted))', display: 'flex', alignItems: 'center', gap: '4px' }}>
              {syncSuccess ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
              <span>{syncMsg}</span>
            </span>
          )}
        </div>
      </div>

      {/* Warning if no integrations are linked */}
      {!isAnyPlatformConnected && (
        <div className="glass-card" style={{
          padding: '20px 24px',
          borderColor: 'hsla(38, 92%, 50%, 0.3)',
          background: 'rgba(245, 158, 11, 0.04)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <AlertCircle size={24} style={{ color: 'hsl(var(--status-warning))', flexShrink: 0 }} />
            <div>
              <strong style={{ color: 'hsl(var(--text-primary))' }}>Connect coding platforms to unlock dashboard analytics!</strong>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem', marginTop: '2px' }}>Connect GitHub, LeetCode, and Codeforces to map commits, streak calendars, skill distributions, and aggregate your DevScore.</p>
            </div>
          </div>
          <Link to="/connect" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
            Connect Platforms
          </Link>
        </div>
      )}

      {/* 2. Quick Metrics Stats Cards */}
      <div className="grid-4">
        {/* Metric 1: DevScore */}
        <div className="glass-card" style={{ padding: '24px', borderLeft: '3px solid hsl(var(--primary))' }}>
          <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'hsl(var(--text-secondary))', fontWeight: 600 }}>Developer score</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: '8px', lineHeight: 1 }}>{profile?.devScore || 0}</div>
          <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', marginTop: '6px' }}>Composite standing rank</div>
        </div>

        {/* Metric 2: Active Streak */}
        <div className="glass-card" style={{ padding: '24px', borderLeft: '3px solid hsl(var(--secondary))' }}>
          <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'hsl(var(--text-secondary))', fontWeight: 600 }}>Active coding streak</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            <Flame size={28} style={{ color: 'hsl(var(--secondary))' }} />
            <span style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1 }}>{profile?.streak?.current || 0} <span style={{ fontSize: '1rem', fontWeight: 550, color: 'hsl(var(--text-secondary))' }}>days</span></span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', marginTop: '6px' }}>Record high: {profile?.streak?.max || 0} days</div>
        </div>

        {/* Metric 3: Integrations Linked */}
        <div className="glass-card" style={{ padding: '24px', borderLeft: '3px solid hsl(var(--tertiary))' }}>
          <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'hsl(var(--text-secondary))', fontWeight: 600 }}>Coding Integrations</div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
            {['github', 'leetcode', 'codeforces'].map(plat => {
              const active = profile?.integrations?.[plat]?.connected;
              return (
                <span
                  key={plat}
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    backgroundColor: active ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255,255,255,0.02)',
                    border: '1px solid',
                    borderColor: active ? 'hsla(150, 84%, 53%, 0.3)' : 'var(--border-light)',
                    color: active ? 'hsl(var(--primary))' : 'hsl(var(--text-muted))'
                  }}
                >
                  {plat}
                </span>
              );
            })}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', marginTop: '12px' }}>Linked repositories & handles</div>
        </div>

        {/* Metric 4: Trophies Badges */}
        <div className="glass-card" style={{ padding: '24px', borderLeft: '3px solid hsl(var(--accent-pink))' }}>
          <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'hsl(var(--text-secondary))', fontWeight: 600 }}>Trophies Earned</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: '8px', lineHeight: 1 }}>{profile?.badges?.length || 0}</div>
          <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', marginTop: '6px' }}>Achievements unlocked</div>
        </div>
      </div>

      {/* 3. Earned Badges Showcase */}
      {profile?.badges?.length > 0 && (
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Award size={18} style={{ color: 'hsl(var(--accent-pink))' }} />
            <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Earned Achievements</h4>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {profile.badges.map((badge, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  padding: '6px 14px',
                  borderRadius: '50px',
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(236, 72, 153, 0.08) 100%)',
                  border: '1px solid rgba(236, 72, 153, 0.25)',
                  color: 'hsl(var(--text-primary))',
                  letterSpacing: '0.015em'
                }}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 4. Unified Contribution Heatmap */}
      {isAnyPlatformConnected && (
        <ContributionHeatmap activityHistory={profile?.activityHistory} />
      )}

      {/* 5. Analytical Charts Grid */}
      <div className="grid-2">
        {/* Chart A: Skills Radar Chart */}
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', minHeight: '380px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Technical Skill Matrix</h4>
          <div style={{ flex: 1, minHeight: '260px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillsData}>
                <PolarGrid stroke="var(--border-light)" />
                <PolarAngleAxis dataKey="subject" stroke="hsl(var(--text-secondary))" fontSize={11} fontWeight={600} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="hsl(var(--text-muted))" fontSize={9} />
                <Radar name="Skills" dataKey="level" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.15} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart B: Activity Progression Line/Area Chart */}
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', minHeight: '380px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>30-Day Activity Progression</h4>
          <div style={{ flex: 1, minHeight: '260px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityTimeline} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="hsl(var(--text-muted))" fontSize={10} tickLine={false} />
                <YAxis stroke="hsl(var(--text-muted))" fontSize={10} tickLine={false} />
                <ChartTooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--bg-card))', border: '1px solid var(--border-light)', borderRadius: '6px' }}
                  labelStyle={{ fontWeight: 600, color: 'hsl(var(--text-primary))' }}
                />
                <Area type="monotone" dataKey="activity" stroke="hsl(var(--secondary))" strokeWidth={2} fillOpacity={1} fill="url(#colorActivity)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart C: Languages Breakdown */}
        {profile?.metrics?.github?.connected !== false && profile?.metrics?.github?.languages?.length > 0 && (
          <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', minHeight: '380px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Language Portfolio Breakdown</h4>
            <div style={{ display: 'flex', alignItems: 'center', flex: 1, flexWrap: 'wrap', gap: '20px' }}>
              <div style={{ flex: 1, minWidth: '180px', height: '240px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={langData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="percentage"
                    >
                      {langData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legends */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {langData.map((lang, idx) => (
                  <div key={lang.name} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span style={{ fontSize: '0.9rem', fontWeight: 550 }}>{lang.name}</span>
                    <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-secondary))' }}>({lang.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Chart D: LeetCode Difficulty Breakdown */}
        {profile?.integrations?.leetcode?.connected && profile?.metrics?.leetcode?.totalSolved > 0 && (
          <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', minHeight: '380px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>LeetCode Solves Difficulty</h4>
            <div style={{ display: 'flex', alignItems: 'center', flex: 1, flexWrap: 'wrap', gap: '20px' }}>
              
              {/* Doughnut */}
              <div style={{ flex: 1, minWidth: '180px', height: '240px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={leetcodeBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="count"
                    >
                      {leetcodeBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                <div style={{ borderBottom: '1px solid var(--border-light)', pb: '8px', mb: '4px' }}>
                  <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', fontWeight: 600 }}>Total Solved</span>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{profile.metrics.leetcode.totalSolved}</div>
                </div>
                {leetcodeBreakdown.map((item) => (
                  <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color }} />
                      <span style={{ fontWeight: 550 }}>{item.name}</span>
                    </div>
                    <span style={{ fontWeight: 600 }}>{item.count} solved</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}
      </div>

      {/* 6. Showcase Projects Gallery (GitHub Repos) */}
      {profile?.integrations?.github?.connected && profile?.metrics?.github?.repos?.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Code2 size={20} style={{ color: 'hsl(var(--primary))' }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Showcase Repositories</h4>
          </div>
          
          <div className="grid-2">
            {profile.metrics.github.repos.map((repo, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'hsl(var(--text-primary))' }}>{repo.name}</span>
                    {repo.url && (
                      <a href={repo.url} target="_blank" rel="noreferrer" style={{ color: 'hsl(var(--text-muted))', hover: { color: 'hsl(var(--primary))' } }}>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem', marginTop: '8px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {repo.description}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'hsl(var(--text-secondary))', borderTop: '1px solid var(--border-light)', paddingTop: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'hsl(var(--secondary))' }} />
                    <span style={{ fontWeight: 600 }}>{repo.language}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <span>&nbsp;&nbsp;★ {repo.stars || 0}</span>
                    <span>&nbsp;&nbsp;⑂ {repo.forks || 0}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. Codeforces Competitions Section */}
      {profile?.integrations?.codeforces?.connected && (
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'hsl(var(--text-primary))' }}>Codeforces Rating Telemetry</h4>
          <div className="grid-4" style={{ gap: '16px' }}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '16px' }}>
              <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', fontWeight: 600 }}>Active Rating</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'hsl(var(--primary))', marginTop: '4px' }}>{profile.metrics.codeforces.rating || 0}</div>
            </div>
            
            <div style={{ backgroundColor: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '16px' }}>
              <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', fontWeight: 600 }}>Peak Rating</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'hsl(var(--text-primary))', marginTop: '4px' }}>{profile.metrics.codeforces.maxRating || 0}</div>
            </div>

            <div style={{ backgroundColor: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '16px' }}>
              <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', fontWeight: 600 }}>Current Rank</span>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'hsl(var(--secondary))', marginTop: '6px' }}>{profile.metrics.codeforces.rank || 'Unrated'}</div>
            </div>

            <div style={{ backgroundColor: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '16px' }}>
              <span style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', textTransform: 'uppercase', fontWeight: 600 }}>Contests Played</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'hsl(var(--text-primary))', marginTop: '4px' }}>{profile.metrics.codeforces.contestsCount || 0}</div>
            </div>
          </div>
        </div>
      )}

      {/* CSS animations inline overrides */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          from { opacity: 0.4; }
          to { opacity: 1; }
        }
      `}</style>

    </div>
  );
};

export default Dashboard;
