import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Terminal, Lock, Mail, User, ShieldAlert, CheckCircle } from 'lucide-react';

const LoginRegister = () => {
  const { login, register, token } = useAuth();
  const navigate = useNavigate();

  // If already logged in, redirect immediately
  React.useEffect(() => {
    if (token) {
      navigate('/dashboard');
    }
  }, [token, navigate]);

  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const resetForm = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleToggle = () => {
    setIsRegister(!isRegister);
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    if (isRegister) {
      if (!username || !email || !password) {
        setErrorMsg('Please populate all registration fields.');
        setLoading(false);
        return;
      }
      if (password.length < 6) {
        setErrorMsg('Password must consist of at least 6 characters.');
        setLoading(false);
        return;
      }

      const res = await register(username, email, password);
      if (res.success) {
        setSuccessMsg('Registration completed. Initializing Developer Profile...');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        setErrorMsg(res.message);
      }
    } else {
      if (!email || !password) {
        setErrorMsg('Please specify both email and password.');
        setLoading(false);
        return;
      }

      const res = await login(email, password);
      if (res.success) {
        setSuccessMsg('Authentication successful. Fetching telemetry dashboard...');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        setErrorMsg(res.message);
      }
    }

    setLoading(false);
  };

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Blur Backgrounds */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '20%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, hsla(262, 83%, 58%, 0.1) 0%, transparent 70%)',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '20%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, hsla(150, 84%, 53%, 0.08) 0%, transparent 70%)',
        zIndex: 0
      }} />

      <div className="glass-card" style={{
        width: '100%',
        maxWidth: '460px',
        padding: '40px',
        position: 'relative',
        zIndex: 1,
        borderRadius: 'var(--radius-lg)'
      }}>
        {/* Header Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '48px',
            height: '48px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'rgba(16, 185, 129, 0.08)',
            color: 'hsl(var(--primary))',
            marginBottom: '16px'
          }}>
            <Terminal size={24} />
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>
            {isRegister ? 'Register your DevConnect profile today.' : 'Sign in to access your developer analytics.'}
          </p>
        </div>

        {/* Status Alerts */}
        {errorMsg && (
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
            marginBottom: '20px'
          }}>
            <ShieldAlert size={18} style={{ flexShrink: 0 }} />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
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
            marginBottom: '20px'
          }}>
            <CheckCircle size={18} style={{ flexShrink: 0 }} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {isRegister && (
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Username</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: '48px', width: '100%' }}
                  placeholder="codeguru"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>
            </div>
          )}

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
              <input
                type="email"
                className="form-input"
                style={{ paddingLeft: '48px', width: '100%' }}
                placeholder="developer@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
              <input
                type="password"
                className="form-input"
                style={{ paddingLeft: '48px', width: '100%' }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '14px', marginTop: '10px' }}
            disabled={loading}
          >
            {loading ? 'Processing telemetry...' : isRegister ? 'Register & Deploy' : 'Authenticate Credentials'}
          </button>
        </form>

        {/* Toggle Anchor */}
        <div style={{ textAlign: 'center', marginTop: '28px', fontSize: '0.9rem', color: 'hsl(var(--text-secondary))' }}>
          {isRegister ? (
            <span>
              Already connected?{' '}
              <button
                onClick={handleToggle}
                style={{ background: 'none', border: 'none', color: 'hsl(var(--primary))', fontWeight: 600, cursor: 'pointer', outline: 'none' }}
              >
                Sign In
              </button>
            </span>
          ) : (
            <span>
              New developer?{' '}
              <button
                onClick={handleToggle}
                style={{ background: 'none', border: 'none', color: 'hsl(var(--primary))', fontWeight: 600, cursor: 'pointer', outline: 'none' }}
              >
                Create Account
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginRegister;
