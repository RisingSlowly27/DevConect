import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('devconnect_token') || null);
  const [loading, setLoading] = useState(true);

  // Configure global authorization headers for authenticated requests
  const getAuthHeaders = () => {
    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  };

  // Fetch logged-in user profile
  const fetchCurrentUser = async (jwtToken) => {
    try {
      const response = await axios.get(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${jwtToken}`
        }
      });
      setUser(response.data.user);
      setProfile(response.data.profile);
    } catch (error) {
      console.error('Failed to load user profile on startup:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchCurrentUser(token);
    } else {
      setLoading(false);
    }
  }, [token]);

  // Login handler
  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { email, password });
      const { token: receivedToken } = response.data;
      localStorage.setItem('devconnect_token', receivedToken);
      setToken(receivedToken);
      await fetchCurrentUser(receivedToken);
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Invalid credentials. Please try again.'
      };
    }
  };

  // Register handler
  const register = async (username, email, password) => {
    try {
      const response = await axios.post(`${API_URL}/auth/register`, { username, email, password });
      const { token: receivedToken } = response.data;
      localStorage.setItem('devconnect_token', receivedToken);
      setToken(receivedToken);
      await fetchCurrentUser(receivedToken);
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed.'
      };
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('devconnect_token');
    setToken(null);
    setUser(null);
    setProfile(null);
  };

  // Refresh profile state after syncing or updating fields
  const syncProfile = async () => {
    if (!token) return;
    try {
      const response = await axios.get(`${API_URL}/auth/me`, getAuthHeaders());
      setProfile(response.data.profile);
    } catch (error) {
      console.error('Failed to refresh profile:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, token, loading, login, register, logout, syncProfile, getAuthHeaders, API_URL }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
