import { useState } from 'react';
import { Button, Typography, TextField, Box, Stack } from '@mui/material';
import { useNavigate } from 'react-router';
import { userAuth } from './AuthContext';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

function LogIn() {
  const [loading, setLoading] = useState(false);
  const [logIn, setLogIn] = useState({
    email: '',
    password: '',
  });

  const { session, loginUser } = userAuth();

  let navigate = useNavigate();
  const handleChange = (e) => {
    setLogIn({
      ...logIn,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    //LogIn user function
    //const loggedin = await loginUser(logIn.email, logIn.password) -- Put this in a try/catch block
    e.preventDefault();
    setLoading(true);
    try {
      const loggedIn = await loginUser(logIn.email, logIn.password);
      if (loggedIn.success) {
        navigate('sidebarnav/profiles');
      }
    } catch (error) {
      alert(error);
    } finally {
      setLoading(false);
    }

    // Comment this out
    /*const { data, error } = await supabase.auth.signInWithPassword({
      email: logIn.email,
      password: logIn.password,
    });
    if (error) {
      alert('Error Logging In', error);
      <Typography>{error}</Typography>;
    } else {
      console.log(data);
      navigate('sidebarnav');
    }*/
    setLoading(false);
  };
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
            size="small"
            value={logIn.email}
            onChange={handleChange}
            /*onChange={handleEmail}*/
          />

          <TextField
            name="password"
            variant="outlined"
            label="Password"
            size="small"
            value={logIn.password}
            onChange={handleChange}
            type="password"
            fullWidth
          />
        </Box>
        <Box sx={{ paddingTop: 2 }}>
          <Button
            type="submit"
            disabled={loading}
            sx={{ border: 2 }}
            variant="contained"
          >
            {loading ? <span>Loading</span> : <span>Log In</span>}
          </Button>
        </Box>
      </form>
      <Box
        display="flex"
        alignItems="center"
        gap={1}
        sx={{
          //flexGrow: 1,
          marginTop: 9,
          border: 1,
          borderRadius: 2,
          //width: 500,

          //height: 510,
          borderColor: '#B0FFFA',
          paddingLeft: 2,
          bgcolor: '#B0FFFA',
        }}
      >
        <TaskAltIcon />
        <Typography>
          Use <strong>cece@gmail.com</strong> with password{' '}
          <strong>CeceAngelaN0477.</strong>{' '}
        </Typography>
      </Box>
    </>
  );
}

export default LogIn;
/*

   width: {
            mobile: '0px',
            tablet: '640px',
            laptop: '1024px',
            desktop: '1200px',
          },
          height: {
            mobile: 0,
            tablet: 640,
            laptop: 1024,
            desktop: 1200,
          },
          fontSize: {
            mobile: '14px',
            tablet: '16px',
            laptop: '18px',
          },
 */
