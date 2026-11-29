import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loginUser, registerUser, verifyOtp as verifyOtpApi, resendOtp as resendOtpApi, getCurrentUser } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('inficreator_auth_token') || null);
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('inficreator_auth_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  // Check user session on initial load
  useEffect(() => {
    const verifySession = async () => {
      const storedToken = localStorage.getItem('inficreator_auth_token');
      if (storedToken) {
        try {
          const res = await getCurrentUser();
          if (res.success && res.data) {
            setUser(res.data);
            localStorage.setItem('inficreator_auth_user', JSON.stringify(res.data));
          } else {
            logout();
          }
        } catch {
          logout();
        }
      }
      setLoading(false);
    };

    verifySession();
  }, []);

  const login = async (email, password) => {
    const res = await loginUser({ email, password });
    if (res.success && res.token) {
      setToken(res.token);
      setUser(res.user);
      localStorage.setItem('inficreator_auth_token', res.token);
      localStorage.setItem('inficreator_auth_user', JSON.stringify(res.user));
    }
    return res;
  };

  const register = async (formData) => {
    return await registerUser(formData);
  };

  const verifyOtp = async (email, otp) => {
    return await verifyOtpApi({ email, otp });
  };

  const resendOtp = async (email) => {
    return await resendOtpApi({ email });
  };

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('inficreator_auth_token');
    localStorage.removeItem('inficreator_auth_user');
    window.location.href = '/login';
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        loading,
        login,
        register,
        verifyOtp,
        resendOtp,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
