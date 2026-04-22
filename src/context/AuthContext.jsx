import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    // First check current logged-in user
    const savedUser = localStorage.getItem('farmtech_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Error loading user from localStorage:', e);
      }
    } else {
      // Migration: check old single-user format and migrate to array
      const oldUser = localStorage.getItem('farmtech_user');
      if (oldUser) {
        try {
          const user = JSON.parse(oldUser);
          localStorage.setItem('farmtech_users', JSON.stringify([user]));
        } catch (e) {
          console.error('Error migrating user:', e);
        }
      }
    }
    setIsLoading(false);
  }, []);

  const signup = (email, password, name) => {
    // Get existing users array
    const existingUsers = localStorage.getItem('farmtech_users');
    let users = [];
    if (existingUsers) {
      try {
        users = JSON.parse(existingUsers);
      } catch (e) {
        users = [];
      }
    }

    // Check if email already exists
    if (users.some(u => u.email === email)) {
      throw new Error('Email already registered');
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      createdAt: new Date().toISOString(),
    };

    // Add to users array and save
    users.push(newUser);
    localStorage.setItem('farmtech_users', JSON.stringify(users));
    // Also set current user for immediate login
    localStorage.setItem('farmtech_user', JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const login = (email, password) => {
    // Check current user first (for persistent sessions)
    const savedUser = localStorage.getItem('farmtech_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        if (userData.email === email && userData.password === password) {
          setUser(userData);
          return userData;
        }
      } catch (e) {
        console.error('Error parsing user from localStorage:', e);
      }
    }

    // Fallback: search in users array
    const existingUsers = localStorage.getItem('farmtech_users');
    if (existingUsers) {
      try {
        const users = JSON.parse(existingUsers);
        const userData = users.find(u => u.email === email && u.password === password);
        if (userData) {
          localStorage.setItem('farmtech_user', JSON.stringify(userData));
          setUser(userData);
          return userData;
        }
      } catch (e) {
        console.error('Error parsing users from localStorage:', e);
      }
    }
    throw new Error('Invalid email or password');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('farmtech_user');
  };

  const updateProfile = (updatedData) => {
    const updated = { ...user, ...updatedData };
    setUser(updated);
    localStorage.setItem('farmtech_user', JSON.stringify(updated));
    
    // Also update in users array
    const existingUsers = localStorage.getItem('farmtech_users');
    if (existingUsers) {
      try {
        const users = JSON.parse(existingUsers);
        const index = users.findIndex(u => u.id === user.id);
        if (index !== -1) {
          users[index] = updated;
          localStorage.setItem('farmtech_users', JSON.stringify(users));
        }
      } catch (e) {
        console.error('Error updating user in array:', e);
      }
    }
    return updated;
  };

  const changePassword = (currentPassword, newPassword) => {
    if (user.password !== currentPassword) {
      throw new Error('Current password is incorrect');
    }
    return updateProfile({ password: newPassword });
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signup, login, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
};
