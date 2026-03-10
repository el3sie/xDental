// A homepage displaying all the dentist using a card component
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Toolbar,
  CardContent,
  Card,
  Grid,
  Button,
} from '@mui/material';
import { userAuth } from './AuthContext'; 
import supabase from '../config/supabaseClient';
import DownloadUserUrl from './DownloadUserUrl';
import { useNavigate } from 'react-router';

const Profiles = () => {
  const [dentists, setDentists] = useState([]);
  const { session } = userAuth();
  const navigate = useNavigate();
  useEffect(() => {
    async function getProfile() {
      //setLoading(true);
      const { data, error } = await supabase
        .from('dentist')
        .select(`id,title,fullname,avatar_url,speciality`)
        .order('created_at', { ascending: true });

      if (data) {
        //console.log(data);
        //setTitle(data.title);
        //setFullname(data.fullname);
        //setAvatarUrl(data.avatar_url);
        //setSpeciality(data.speciality);
        const fetchedDentistProfile = data.map((dentistProfile) => ({
          id: dentistProfile.id,
          avatar_url: dentistProfile.avatar_url,
          title: dentistProfile.title,
          fullname: dentistProfile.fullname,
          speciality: dentistProfile.speciality,
        }));
        setDentists(fetchedDentistProfile);
      } else {
        console.log(error);
      }
      //setLoading(false);
    }
    getProfile();
  }, []);

  const dedicatedCalendar = async (patientId, dentistId) => {
    navigate(`/sidebarnav/calendar/${patientId}/${dentistId}`);
    //navigate(`/sidebarnav/calendar?dentistId=${dentistId}&patientId=${patientId}`)
    console.log('patientId', session.user.id);
    console.log('dentistId', dentistId);
    //setPatients([...patients, session.user.id]);
    /*const { data, error } = await supabase
      .from('dentists_appointment')
      .insert({ patientid: session.user.id, dentistid: dentistId });
    if (error) {
      console.log('There was an error', error);
    } else {
      console.log('dentist linked to patient successfully');
    }*/
  };

  const dentistcard = (
    <CardContent>
      <Box sx={{ flexGrow: 1 }}>
        <Grid
          container
          spacing={{ xs: 2, md: 3 }}
          columns={{ xs: 4, sm: 8, md: 12 }}
        >
          {dentists.map((displayDentists) => (
            <Grid
              key={displayDentists.index}
              size={{ mobile: 0, tablet: 640, laptop: 1024, desktop: 1200 }}
            >
              <DownloadUserUrl
                url={displayDentists.avatar_url}
                size={200}
                variant="rounded"
              />
              <Typography>
                {`${displayDentists.title}. ${displayDentists.fullname}`}
              </Typography>
              <Typography>{displayDentists.speciality}</Typography>
              <Button
                variant="contained"
                onClick={() =>
                  dedicatedCalendar(session.user.id, displayDentists.id)
                } //displayDentists.id
              >
                {' '}
                Book an Appointment
              </Button>
            </Grid>
          ))}
        </Grid>
      </Box>
    </CardContent>
  );

  return (
    <Box component="main" sx={{ flexGrow: 1, paddingLeft: 8 }}>
      <Toolbar />
      <Box
        sx={{
          marginTop: 4,
        }}
      >
        <Card variant="outlined" sx={{ minWidth: 275, flexGrow: 1 }}>
          {dentistcard}
        </Card>
      </Box>
    </Box>
  );
};

export default Profiles;
/*component="main"
sx={{
  p: 1,
}}*/
