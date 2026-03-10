import './signup.css';
import { TextField, Button, Typography, Box, Grid, Stack } from '@mui/material';
import styled from '@mui/system/styled';
import { useState } from 'react';
import './signup.css';
//import supabase from '../config/supabaseClient';
import { userAuth } from './AuthContext';
import { useNavigate } from 'react-router';

function DentistSignUp() {
  const [dentistSignUp, setDentistSignUp] = useState({
    title: '',
    fullname: '',
    email: '',
    password: '',
    phone: '',
    speciality: '',
  });

  const { session, signUpNewUser } = userAuth();
  //console.log(session);
  let navigate = useNavigate();
  const handleChange = (e) => {
    setDentistSignUp({
      ...dentistSignUp,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await signUpNewUser(
        dentistSignUp.email,
        dentistSignUp.password,
        dentistSignUp.fullname,
        dentistSignUp.speciality,
        dentistSignUp.title,
        dentistSignUp.phone
      );
      if (result.success) {
        alert('Check Email for Verification');
        navigate('login');
      }
    } catch (error) {
      alert(error);
    }
    // sign up code from supabase here
    /*const { data, error } = await supabase.auth.signUp({
      email: dentistSignUp.email,
      password: dentistSignUp.password,
      options: {
        data: {
          fullname: dentistSignUp.fullname,
          speciality: dentistSignUp.speciality,
          title: dentistSignUp.title,
          phone: dentistSignUp.phone,
          role: 'dentist',
        },
      },
    });
    if (error) {
      console.log('Error Signing Up', error);
    } else {
      alert('Check your email for verification');
    }*/
  };

  //console.log(dentistSignUp);

  /* */

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Box
          sx={{
            display: 'grid',
            gap: 1,
            gridTemplateColumns: 'repeat(2, 1fr)',
            width: '100%',
          }}
        > 
          <TextField
            name="email"
            variant="outlined"
            label="Email"
            value={dentistSignUp.email}
            size="small"
            onChange={handleChange}
            //fullWidth
          />

          <TextField
            name="password"
            variant="outlined"
            label="Password"
            //maximum password length
            value={dentistSignUp.password}
            size="small"
            onChange={handleChange}
            type="password"
          />

          <TextField
            name="title"
            variant="outlined"
            label=" Title"
            value={dentistSignUp.title}
            size="small"
            onChange={handleChange}
          />

          <TextField
            name="fullname"
            variant="outlined"
            label="Full Name"
            value={dentistSignUp.fullname}
            size="small"
            onChange={handleChange}
          />

          <TextField
            name="speciality"
            variant="outlined"
            label="Speciality"
            value={dentistSignUp.speciality}
            size="small"
            onChange={handleChange}
          />

          <TextField
            name="phone"
            variant="outlined"
            label="Phone"
            value={dentistSignUp.phone}
            size="small"
            type="number"
            onChange={handleChange}
          />
        </Box>
        <Box sx={{ paddingTop: 2 }}>
          <Button type="submit" variant="contained" sx={{ border: 2 }}>
            Create Account
          </Button>
        </Box>
      </form>

      {/*<Typography>Or Register With</Typography>
        <div>
          <Button>Google</Button>
          <Button>Apple</Button>
        </div>*/}
    </>
  );
}

export default DentistSignUp;
