import React from 'react';
import { userAuth } from './AuthContext';
import { Typography } from '@mui/material';
//import { Navigate, useNavigate } from 'react-router';
import Drawer from './Drawer';
import Unauthorized from './Unauthorized';

const RestrictedDrawer = () => {
  const { session } = userAuth();
  //let navigate = useNavigate();
  const user = session.user.user_metadata.role === 'dentist';

  return <>{user ? <Drawer /> : <Unauthorized />}</>;
};

export default RestrictedDrawer;
