import React from 'react';
import { userAuth } from './AuthContext';
import { Typography } from '@mui/material';
import { Navigate, useNavigate } from 'react-router';
import Patients from './Patients';
import Unauthorized from './Unauthorized';
const ProtectedPatientRoute = () => {
  const { session } = userAuth();
  let navigate = useNavigate();
  const user = session.user.user_metadata.role === 'patient';

  return <>{user ? <Patients /> : <Unauthorized />}</>;
  /*const user = session.user.user_metadata.role === 'patient';
  return user ? (
    <Navigate to="/patients" />
  ) : (
    alert(' Unauthorized User')
  );*/
};

export default ProtectedPatientRoute;
