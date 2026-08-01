import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Loader } from './Loader';

export const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, token, role, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <Loader label="Authenticating session..." />;
  }

  if (!token || !user) {
    // Redirect to matching role login page
    let redirectPath = '/volunteer/login';
    if (allowedRole === 'organizer') redirectPath = '/organizer/login';
    if (allowedRole === 'sponsor') redirectPath = '/sponsor/login';
    
    return <Navigate to={redirectPath} state={{ from: location }} replace />;
  }

  if (allowedRole && role !== allowedRole) {
    // If role doesn't match, send to home
    return <Navigate to="/" replace />;
  }

  return children;
};
