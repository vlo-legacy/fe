// PrivateRoute.tsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { getAuthenticator } from './utilities/localStorage';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthen = !!getAuthenticator();

  return isAuthen ? children : <Navigate to='/login' replace />;
};

export default PrivateRoute;
