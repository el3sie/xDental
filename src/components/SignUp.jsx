import { TextField, Button, Stack, Typography, Box } from '@mui/material';
import { useState } from 'react';
import './signup.css';
import { useNavigate } from 'react-router';
import { userAuth } from './AuthContext';


function SignUp() {
  const [patientSignUp, setpatientSignUp] = useState({
    fullname: '',
    email: '',
    password: '',
    phone: '',
  });
  const { session, signUpNewPatient } = userAuth();
  let navigate = useNavigate();
  const handleChange = (e) => {
    setpatientSignUp({
      ...patientSignUp,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await signUpNewPatient(
        patientSignUp.email,
        patientSignUp.password,
        patientSignUp.fullname,
        patientSignUp.phone
      );
      if (result.success) {
        alert('Check Email for Verification');
        navigate('login');
      }
    } catch (error) {
      alert(error);
    }
  };
  //console.log(patientSignUp);

  return (
    <>
      <div className="SignUp">
        <form onSubmit={handleSubmit}>
        
          <Box sx={{
            display: 'grid',
            gap: 1,
            gridTemplateColumns: 'repeat(2, 1fr)',
            width: '100%'
          }}>
            <TextField
              name="fullname"
              variant="outlined"
              label="Full Name"
              value={patientSignUp.fullname}
              size="small"
              onChange={handleChange}
            />
            <TextField
              name="email"
              variant="outlined"
              label="Email"
              value={patientSignUp.email}
              size="small"
              onChange={handleChange}
            />
            <TextField
              name="password"
              variant="outlined"
              label="Password"
              type="password"
              value={patientSignUp.password}
              size="small"
              onChange={handleChange}
            />
            <TextField
              name="phone"
              variant="outlined"
              label="Phone"
              type="number"
              value={patientSignUp.phone}
              size="small"
              onChange={handleChange}
            />
          </Box>
        
          <Box sx={{ paddingTop: 2 }}>
            <Button type="submit" variant='contained'  sx={{ border: 2 }}>Create Account </Button>
          </Box>
     
        </form>
      </div>
    </>
  );
}

export default SignUp;
{
  /*<Typography>Or Register With</Typography>
        <div>
          <Button>Google</Button>
          <Button>Apple</Button>
        </div> */
  /*e.preventDefault();
    const { data, error } = await supabase.auth.signUp({
      email: patientSignUp.email,
      password: patientSignUp.password,
      options: {
        data: {
          fullname: patientSignUp.fullname,
          phone: patientSignUp.phone,
          role: 'patient',
        },
      },
    });
    if (error) {
      console.log('Error Signing Up', error);
    } else {
      alert('Check your email for verification');
    }*/
}
