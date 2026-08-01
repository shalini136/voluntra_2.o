import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('voluntra_token');
    const savedUser = localStorage.getItem('voluntra_user');
    const savedRole = localStorage.getItem('voluntra_role');

    if (savedToken && savedUser && savedRole) {
      setToken(savedToken);
      try {
        setUser(JSON.parse(savedUser));
        setRole(savedRole);
      } catch (e) {
        localStorage.clear();
      }
    }
    setLoading(false);
  }, []);

  const login = (userData, tokenData, userRole) => {
    setUser(userData);
    setToken(tokenData);
    setRole(userRole);
    localStorage.setItem('voluntra_token', tokenData);
    localStorage.setItem('voluntra_user', JSON.stringify(userData));
    localStorage.setItem('voluntra_role', userRole);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setRole(null);
    localStorage.removeItem('voluntra_token');
    localStorage.removeItem('voluntra_user');
    localStorage.removeItem('voluntra_role');
  };

  return (
    <AuthContext.Provider value={{ user, token, role, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
