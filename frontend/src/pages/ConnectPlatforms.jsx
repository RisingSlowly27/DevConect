import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import { Unlink, CheckCircle, AlertCircle, RefreshCw, KeyRound, Award, Code } from 'lucide-react';

const Github = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 24} height={props.size || 24} fill="currentColor" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const ConnectPlatforms = () => {
  const { profile, token, syncProfile, getAuthHeaders, API_URL } = useAuth();

  const [githubUser, setGithubUser] = useState('');
  const [leetcodeUser, setLeetcodeUser] = useState('');
  const [codeforcesUser, setCodeforcesUser] = useState('');

  const [loadingPlat, setLoadingPlat] = useState(''); // 'github', 'leetcode', 'codeforces'
  const [feedback, setFeedback] = useState({ type: '', msg: '' });

  const showFeedback = (type, msg) => {
    setFeedback({ type, msg });
    setTimeout(() => {
      setFeedback({ type: '', msg: '' });
    }, 4000);
  };

  const handleConnect = async (platform, username) => {
    if (!username.trim()) {
      showFeedback('error', `Please enter a valid ${platform} username.`);
      return;
    }

    setLoadingPlat(platform);
    try {
      // 1. Connect
      const connectRes = await axios.post(
        `${API_URL}/integrations/connect`,
        { platform, username: username.trim() },
        getAuthHeaders()
      );

      if (connectRes.data) {
        showFeedback('success', `Successfully linked ${platform} handle. Retrieving coding statistics...`);
        
        // 2. Trigger automatic telemetry sync immediately
        await axios.post(`${API_URL}/integrations/sync`, {}, getAuthHeaders());
        
        // Refresh session
        await syncProfile();
        
        // Reset local input
        if (platform === 'github') setGithubUser('');
        if (platform === 'leetcode') setLeetcodeUser('');
        if (platform === 'codeforces') setCodeforcesUser('');
        
        showFeedback('success', `Synchronized ${platform} statistics successfully.`);
      }
    } catch (err) {
      console.error('Failed to link platform:', err);
      showFeedback('error', err.response?.data?.message || `Failed to establish connection with ${platform}.`);
    } finally {
      setLoadingPlat('');
    }
  };

  const handleDisconnect = async (platform) => {
    if (!window.confirm(`Are you sure you want to disconnect your ${platform} integration? Cached statistics will be deleted.`)) {
      return;
    }

    setLoadingPlat(platform);
    try {
      const res = await axios.post(
        `${API_URL}/integrations/disconnect`,
        { platform },
        getAuthHeaders()
      );

      if (res.data) {
        showFeedback('success', `Disconnected ${platform} integration.`);
        await syncProfile();
      }
    } catch (err) {
      console.error('Failed to disconnect platform:', err);
      showFeedback('error', `Failed to disconnect ${platform}.`);
    } finally {
      setLoadingPlat('');
    }
  };

  return (
    <div className="container section-padding" style={{ maxWidth: '900px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Connect Coding Platforms</h2>
        <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '1rem', marginTop: '8px', maxWidth: '600px', margin: '8px auto 0 auto' }}>
          Integrate your profiles to cache activity timelines, languages, public stars, streaks, and calculate your composite DevScore.
        </p>
      </div>

      {/* Status Banners */}
      {feedback.msg && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          backgroundColor: feedback.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
          border: '1px solid',
          borderColor: feedback.type === 'success' ? 'hsla(150, 84%, 53%, 0.2)' : 'hsla(0, 84%, 60%, 0.2)',
          borderRadius: 'var(--radius-sm)',
          padding: '14px 20px',
          color: feedback.type === 'success' ? 'hsl(var(--primary))' : 'hsl(var(--status-danger))',
          fontSize: '0.9rem',
          marginBottom: '32px',
          transition: 'all 0.3s ease'
        }}>
          {feedback.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span>{feedback.msg}</span>
        </div>
      )}

      {/* Grid of integrations */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* GitHub Integration Card */}
        <div className="glass-card" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'hsl(var(--text-primary))'
            }}>
              <Github size={30} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>GitHub</h3>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem', marginTop: '2px' }}>
                Track public repositories count, total stars received, languages breakdown, and commit estimates.
              </p>
            </div>
          </div>

          <div>
            {profile?.integrations?.github?.connected ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '0.85rem', color: 'hsl(var(--primary))', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                  Linked: @{profile.integrations.github.username}
                </span>
                <button
                  onClick={() => handleDisconnect('github')}
                  className="btn-secondary"
                  disabled={loadingPlat === 'github'}
                  style={{ borderColor: 'hsl(var(--status-danger))', color: 'hsl(var(--status-danger))', hover: { backgroundColor: 'rgba(239,68,68,0.05)' } }}
                >
                  <Unlink size={14} />
                  <span>Unlink</span>
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ width: '180px', padding: '8px 12px', fontSize: '0.85rem' }}
                  placeholder="github_username"
                  value={githubUser}
                  onChange={(e) => setGithubUser(e.target.value)}
                  disabled={loadingPlat === 'github'}
                />
                <button
                  onClick={() => handleConnect('github', githubUser)}
                  className="btn-primary"
                  disabled={loadingPlat === 'github'}
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  {loadingPlat === 'github' ? 'Connecting...' : 'Connect'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* LeetCode Integration Card */}
        <div className="glass-card" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(245, 158, 11, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f59e0b'
            }}>
              <Code size={30} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>LeetCode</h3>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem', marginTop: '2px' }}>
                Monitor solved problems split by difficulty (Easy, Medium, Hard), rankings, and reputation score.
              </p>
            </div>
          </div>

          <div>
            {profile?.integrations?.leetcode?.connected ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '0.85rem', color: 'hsl(var(--primary))', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                  Linked: @{profile.integrations.leetcode.username}
                </span>
                <button
                  onClick={() => handleDisconnect('leetcode')}
                  className="btn-secondary"
                  disabled={loadingPlat === 'leetcode'}
                  style={{ borderColor: 'hsl(var(--status-danger))', color: 'hsl(var(--status-danger))' }}
                >
                  <Unlink size={14} />
                  <span>Unlink</span>
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ width: '180px', padding: '8px 12px', fontSize: '0.85rem' }}
                  placeholder="leetcode_username"
                  value={leetcodeUser}
                  onChange={(e) => setLeetcodeUser(e.target.value)}
                  disabled={loadingPlat === 'leetcode'}
                />
                <button
                  onClick={() => handleConnect('leetcode', leetcodeUser)}
                  className="btn-primary"
                  disabled={loadingPlat === 'leetcode'}
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  {loadingPlat === 'leetcode' ? 'Connecting...' : 'Connect'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Codeforces Integration Card */}
        <div className="glass-card" style={{ padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(59, 130, 246, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#3b82f6'
            }}>
              <Award size={30} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Codeforces</h3>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem', marginTop: '2px' }}>
                Sync competitive programming ratings, ranks (Specialist, Expert), and contest counts.
              </p>
            </div>
          </div>

          <div>
            {profile?.integrations?.codeforces?.connected ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '0.85rem', color: 'hsl(var(--primary))', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                  Linked: @{profile.integrations.codeforces.username}
                </span>
                <button
                  onClick={() => handleDisconnect('codeforces')}
                  className="btn-secondary"
                  disabled={loadingPlat === 'codeforces'}
                  style={{ borderColor: 'hsl(var(--status-danger))', color: 'hsl(var(--status-danger))' }}
                >
                  <Unlink size={14} />
                  <span>Unlink</span>
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ width: '180px', padding: '8px 12px', fontSize: '0.85rem' }}
                  placeholder="codeforces_username"
                  value={codeforcesUser}
                  onChange={(e) => setCodeforcesUser(e.target.value)}
                  disabled={loadingPlat === 'codeforces'}
                />
                <button
                  onClick={() => handleConnect('codeforces', codeforcesUser)}
                  className="btn-primary"
                  disabled={loadingPlat === 'codeforces'}
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  {loadingPlat === 'codeforces' ? 'Connecting...' : 'Connect'}
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default ConnectPlatforms;
