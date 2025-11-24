import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '@/types';
import { usersApi } from '@/services/api'; // Added for refresh

interface AuthContextType {
  currentUser: User | null;
  login: (user: User) => void;
  logout: () => void;
  checkIsLoggedIn: () => boolean;
  getCurrentUserId: () => number | null;
  refreshUser: () => void; // Added
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setCurrentUser(parsedUser);
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('currentUser');
        localStorage.removeItem('currentUserId');
      }
    }
  }, []);

  const login = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('currentUserId', user.idUsuario.toString());
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentUserId');
  };

  const checkIsLoggedIn = (): boolean => {
    return currentUser !== null;
  };

  const getCurrentUserId = (): number | null => {
    return currentUser?.idUsuario || null;
  };

  const refreshUser = async () => {
    const userId = getCurrentUserId();
    if (!userId) return;

    try {
      const resp = await usersApi.buscarPorId(userId);
      if (resp.success && resp.data) {
        setCurrentUser(resp.data);
        localStorage.setItem('currentUser', JSON.stringify(resp.data));
      }
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  const value: AuthContextType = {
    currentUser,
    login,
    logout,
    checkIsLoggedIn,
    getCurrentUserId,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};