import React from 'react';
import SignUp from '../components/SignUp';
import DentistSignUp from '../components/DentistSignUp';
import LogIn from '../components/LogIn';
import { useNavigate, useLocation, Outlet } from 'react-router';
import Box from '@mui/system/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Container, Grid, Paper, Typography } from '@mui/material';
import MUI from '../assets/mui.png';
import Supabase from '../assets/supabase.png';
import ReactLogo from '../assets/reactlogo.png';
import HandymanIcon from '@mui/icons-material/Handyman';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { useMediaQuery, useTheme } from '@mui/material';

export default function Authentication() {
  const navItems = [
    { label: 'LogIn', path: '/login', value: '1' },
    { label: 'Patient SignUp', path: '/signup', value: '2' },
    { label: 'Dentist SignUp', path: '/dentistsignup', value: '3' },
  ];
  const navigate = useNavigate();
  const location = useLocation();

  const pathToValueMap = navItems.reduce((acc, item) => {
    acc[item.path] = item.value;
    return acc;
  }, []);

  const valueToPathMap = navItems.reduce((acc, item) => {
    acc[item.value] = item.path;
    return acc;
  }, []);

  const currentValue = pathToValueMap[location.pathname] || '1';

  const handleChange = (event, newValue) => {
    navigate(valueToPathMap[newValue]);
  };

  const LargeScreen = () => {
    return (
      <Box
        sx={{
          //typography: 'body1',
          display: 'grid',
          //alignContent: 'center',
          //gap: 1,
          gridTemplateColumns: 'repeat(2, 1fr)',
          //backgroundColor: 'lightblue',
          flexGrow: 1,
          //backgroundSize: 'cover',
          width: '100%',
        }}
      >
        <Grid size={{ mobile: 0, tablet: 640, laptop: 1024, desktop: 1200 }}>
          <DotLottieReact
            src="/src/assets/Clean tooth.lottie"
            autoplay
            loop
            height={50}
            width={50}
          />
        </Grid>
        <Grid size={{ mobile: 0, tablet: 640, laptop: 1024, desktop: 1200 }}>
          <TabContext value={currentValue}>
            <Box sx={{ borderColor: 'green' }}>
              <TabList
                onChange={handleChange}
                aria-label="lab API tabs example"
              >
                {navItems.map((item) => (
                  <Tab key={item.value} label={item.label} value={item.value} />
                ))}
              </TabList>
            </Box>
            <Outlet />

            <TabPanel value="1">
              <LogIn />
            </TabPanel>
            <TabPanel value="2">
              <SignUp />
            </TabPanel>
            <TabPanel value="3">
              <DentistSignUp />
            </TabPanel>
          </TabContext>
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            sx={{
              marginTop: 25,
              border: 1,
              borderRadius: 2,
              width: 200,
              height: 50,
              borderColor: '#FFFDE1',
              paddingLeft: 2,
              bgcolor: '#FFFDE1',
            }}
          >
            <HandymanIcon fontSize="medium" sx={{ color: '#FBE580' }} />
            <Typography variant="h5"> Built With :</Typography>
          </Box>
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            sx={{ margin: 2, marginLeft: 2 }}
          >
            <img src={MUI} alt="mui" height="20" title="Material Design" />
            <img src={ReactLogo} alt="react" height="20" title="React" />
            <img
              src={Supabase}
              alt="supabase"
              height="20"
              title="Supabase for Backend"
            />
          </Box>
        </Grid>
      </Box>
    );
  };
  {
    /* <LargeScreen/>*/
  }
  const MobileAuth = () => {
    return (
      <Box sx={{ flexGrow: 1, width: '100%' }}>
        <DotLottieReact
          src="/src/assets/Clean tooth.lottie"
          autoplay
          loop
          height={10}
          width={50}
        />
        <TabContext value={currentValue}>
          <Box sx={{ borderColor: 'green' }}>
            <TabList onChange={handleChange} aria-label="lab API tabs example">
              {navItems.map((item) => (
                <Tab key={item.value} label={item.label} value={item.value} />
              ))}
            </TabList>
          </Box>
          <Outlet />

          <TabPanel value="1">
            <LogIn />
          </TabPanel>
          <TabPanel value="2">
            <SignUp />
          </TabPanel>
          <TabPanel value="3">
            <DentistSignUp />
          </TabPanel>
        </TabContext>
        <Box
          display="flex"
          alignItems="center"
          gap={1}
          sx={{
            marginTop: 5,
            border: 1,
            borderRadius: 2,
            width: '50%',
            height: 50,
            borderColor: '#FFFDE1',
            paddingLeft: 2,
            bgcolor: '#FFFDE1',
          }}
        >
          <HandymanIcon fontSize="medium" sx={{ color: '#FBE580' }} />
          <Typography variant="h5"> Built With :</Typography>
        </Box>
        <Box
          display="flex"
          alignItems="center"
          gap={1}
          sx={{ margin: 2, marginLeft: 2 }}
        >
          <img src={MUI} alt="mui" height="20" title="Material Design" />
          <img src={ReactLogo} alt="react" height="20" title="React" />
          <img
            src={Supabase}
            alt="supabase"
            height="20"
            title="Supabase for Backend"
          />
        </Box>
      </Box>
    );
  };
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
  return <>{isDesktop ? <LargeScreen /> : <MobileAuth />}</>;
}
