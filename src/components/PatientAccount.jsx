import { TextField, Button, Stack, Typography, Box, Grid } from '@mui/material';
import React, { useState, useEffect } from 'react';
//import './signup.css';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { userAuth } from './AuthContext';
import supabase from '../config/supabaseClient';
import UserAvatar from './UserAvatar';
//import Avatar from './Avatar';

export default function DentistAccount() {
  //let logged-in users view and update their detials/info and profile picture in this component
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState(null);
  const [fullname, setFullname] = useState(null);
  const [avatar_url, setAvatarUrl] = useState(null);

  const { session } = userAuth();

  useEffect(() => {
    async function getProfile() {
      setLoading(true);
      const { data, error } = await supabase
        .from('dentist')
        .select(`title,fullname,avatar_url`)
        .eq('id', session.user.id)
        .single();

      if (data) {
        setTitle(data.title);
        setFullname(data.fullname);
        setAvatarUrl(data.avatar_url);
      } else {
        console.log(error);
      }
      setLoading(false);
    }
    getProfile();
  }, []);
  // Add 'session' as a dependency in the useeffect

  const updateProfile = async (event, avatarUrl) => {
    //update user profile
    event.preventDefault();
    setLoading(true);
    const updates = {
      id: session.user.id,
      title,
      fullname,
      avatar_url: avatarUrl,
    };
    const { error } = await supabase.from('dentist').upsert(updates);

    if (error) {
      alert(error.message);
    } else {
      setAvatarUrl(avatarUrl);
    }
    setLoading(false);
  };

  const handleCancel = () => {
    //Dont Save changes revert back to the default values in state
    console.log('Cancel Change');
  };
  const card = (
    <>
      <CardContent>
        <UserAvatar
          size={200}
          onUpload={(event, url) => {
            updateProfile(event, url);
          }}
          url={avatar_url}
        />
        <Box
          sx={{
            marginTop: 5,
            maxWidth: '100%',
            width: 950,
            flexGrow: 1,
          }}
        >
          <Stack direction="column" spacing={1.5} margin={1}>
            {' '}
            {/* spacing={1.5} direction="column" */}
            <TextField
              name="title"
              variant="outlined"
              label=" Title"
              //value={title || ''} // If there is already a value for the dentist_title in the database then use it as the value for this textfield, if there is no value from the database then enter a new title as the value for the dentist
              size="small"
              value={title || ''}
              onChange={(e) => setTitle(e.target.value)}
            />
            <TextField
              name="email"
              variant="outlined"
              label=" Email"
              disabled
              size="small"
              value={session.user.email}
            />
            <TextField
              name="fullname"
              variant="outlined"
              label="Full Name"
              size="small"
              value={fullname || ''}
              onChange={(e) => setFullname(e.target.value)}
            />
            <TextField
              name="speciality"
              variant="outlined"
              label="Speciality"
              size="small"
              disabled
              value={session.user.user_metadata.speciality}
            />
          </Stack>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Stack direction="row" spacing={1}>
              <Button onChange={handleCancel} variant="contained" color="error">
                Cancel
              </Button>
              <Button
                variant="contained"
                color="success"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Loading...' : ' Save Changes'}
              </Button>
            </Stack>
          </Box>
        </Box>
      </CardContent>
    </>
  );
  return (
    <form onSubmit={updateProfile}>
      <Box
        component="main"
        sx={{
          padding: 9,
          flexGrow: 1,
          width: {
            xs: '0px',
            sm: '600px',
            md: '900px',
            lg: '1200px',
            xl: '1536px',
          },
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'Medium' }}>
            Account
          </Typography>
        </Box>
        <Box
          sx={{
            minWidth: 275,
            marginTop: 4,
            alignItems: 'center',
          }}
        >
          <Card variant="outlined">{card}</Card>
        </Box>
      </Box>
    </form>
  );
}
