import React from 'react';
import { userAuth } from './AuthContext';
import { Typography } from '@mui/material';
import Appointments from './Appointments';
import Unauthorized from './Unauthorized';

const RestrictedRoute = ({ children }) => {
  const { session } = userAuth();
  /*if (session.user.user_metadata.role === 'dentist') {
    return <Typography>Loading</Typography>;
  }
  return <>{session ? <>{children}</> : console.log(' Unauthorized User')}</>;*/
  const user = session.user.user_metadata.role === 'dentist';
  return user ? <Appointments /> : <Unauthorized />;
};

export default RestrictedRoute;
