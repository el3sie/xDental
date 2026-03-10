import React from 'react';
import { userAuth } from './AuthContext';
import { Navigate } from 'react-router';
import { Typography } from '@mui/material';

const ProtectedRoutes = ({ children }) => {
  const { session } = userAuth();
  if (session === undefined) {
    return <Typography>Loading</Typography>;
  }
  return <>{session ? <>{children}</> : <Navigate to="/" />}</>;
};

export default ProtectedRoutes;
 