import React, { useState, useEffect } from 'react';
import { userAuth } from './AuthContext';
import DentistAccount from './DentistAccount';
import PatientAccount from './PatientAccount';
import CircularProgress from '@mui/material/CircularProgress';
const AccountRouter = () => {
  const { session } = userAuth();

  if (!session) {
    return <CircularProgress color="inherit" />;
  }
  if (session.user.user_metadata.role === 'dentist') {
    return <DentistAccount />;
  } else if (session.user.user_metadata.role === 'patient') {
    return <PatientAccount />;
  } else {
    alert('No Account Found');
  }
};

export default AccountRouter;
