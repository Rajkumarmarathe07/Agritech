import React, { createContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const hydrateUser = async () => {
      const token = localStorage.getItem('farmtech_token');
      const savedUser = localStorage.getItem('farmtech_user');

      if (!token) {
        if (savedUser) {
          localStorage.removeItem('farmtech_user');
        }
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await authAPI.getCurrentUser();
        setUser(currentUser);
        localStorage.setItem('farmtech_user', JSON.stringify(currentUser));
      } catch (error) {
        console.error('Error restoring session:', error);
        localStorage.removeItem('farmtech_token');
        localStorage.removeItem('farmtech_user');
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    hydrateUser();
  }, []);

  const signup = async (email, password, name) => {
    const response = await authAPI.register({ name, email, password });
    localStorage.setItem('farmtech_token', response.token);
    localStorage.setItem('farmtech_user', JSON.stringify(response.user));
    setUser(response.user);
    return response.user;
  };

  const login = async (email, password) => {
    const response = await authAPI.login({ email, password });
    localStorage.setItem('farmtech_token', response.token);
    localStorage.setItem('farmtech_user', JSON.stringify(response.user));
    setUser(response.user);
    return response.user;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('farmtech_token');
    localStorage.removeItem('farmtech_user');
  };

  const updateProfile = async (updatedData) => {
    const updated = await authAPI.updateProfile(updatedData);
    setUser(updated);
    localStorage.setItem('farmtech_user', JSON.stringify(updated));
    return updated;
  };

  const changePassword = async (currentPassword, newPassword) => {
    return authAPI.changePassword({ currentPassword, newPassword });
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signup, login, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
};
