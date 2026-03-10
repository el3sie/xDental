import React, { useState, useEffect } from 'react';
import './App.css';
import { Routes, Route, data, Navigate } from 'react-router';
import SidebarNav from './components/SidebarNav';
import Authentication from './components/Authentication';
import Calendar from './components/Calendar';
import Appointments from './components/Appointments';
import Patients from './components/Patients';
import Folder from './components/Folder';
import { Box } from '@mui/material';
import LogIn from './components/LogIn';
import ProtectedRoutes from './components/ProtectedRoutes';
import RestrictedRoute from './components/RestrictedRoute';
import ProtectedPatientRoute from './components/ProtectedPatientRoute';
import RestrictedDrawer from './components/RestrictedDrawer';
import Profiles from './components/Profiles';
import AccountRouter from './components/AccountRouter';
import Drawer from './components/Drawer';
import PatientFolder from './components/PatientFolder';
 
function App() {
  return (
    <Box>  {/* sx={{ display: 'flex' }}*/}
      <Routes>
        <Route path="/" element={<Authentication />}>
          <Route path="login" />
          <Route path="signup" />
          <Route path="dentistsignup" />
        </Route>
        <Route
          path="sidebarnav"
          element={
            <ProtectedRoutes>
              <SidebarNav />
            </ProtectedRoutes>
          }
        >
          <Route path="profiles" element={<Profiles />} />

          <Route
            path="patients"
            element={
              <ProtectedPatientRoute>
                <Patients />
              </ProtectedPatientRoute>
            }
          />

          <Route path="patientFolder/:notesID" element={<PatientFolder />} />
          <Route
            path="appointments"
            element={
              <RestrictedRoute>
                <Appointments />
              </RestrictedRoute>
            }
          />

          <Route
            path="drawer"
            element={
              <RestrictedDrawer>
                <Drawer />
              </RestrictedDrawer>
            }
          />

          <Route
            path="folder/:notesID"
            element={
              <RestrictedRoute>
                <Folder />
              </RestrictedRoute>
            }
          />
          <Route
            path="drawer"
            element={
              <RestrictedRoute>
                <Drawer />
              </RestrictedRoute>
            }
          />

          <Route path="calendar/:patientId/:dentistId" element={<Calendar />} />
          {/*<Route path="calendar/:patientId/" element={<Calendar />} />*/}
          <Route path="calendar" element={<Calendar />} />
          {/*<Route path="account" element={<DentistAccount />} />*/}
          <Route path="account" element={<AccountRouter />} />
        </Route>
      </Routes>
    </Box>
  );
}

export default App;
{
  /**<Route
            path="dentists"
            element={
              <RestrictedRoute>
                <Dentists />
              </RestrictedRoute>
            }
          /> */
}
/*<Route path="/user/:userId/profile/:section" element={<UserProfile />} />*/

/*

 <Route
            path="appointments"
            element={
              <RestrictedRoute>
                <Appointments />
              </RestrictedRoute>
            }
          />

           <Route
            path="drawer"
            element={
              <RestrictedRoute>
                <Drawer />
              </RestrictedRoute>
            }
          />
*/
