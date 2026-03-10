import React, { useState, useEffect } from 'react';
import { Avatar, Box } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';

import supabase from '../config/supabaseClient';

const DownloadUserUrl = ({ url, size, variant }) => {
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (url) downloadImage(url);
  }, [url]);

  const downloadImage = async (path) => {
    try {
      setLoading(true);
      const { data, error } = await supabase.storage
        .from('avatars')
        .download(path);
      if (error) {
        throw error;
      }

      const url = URL.createObjectURL(data);
      setAvatarUrl(url);
    } catch (error) {
      //alert('Error downloading image:', error);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Box>
      {loading ? (
        <CircularProgress size="30px" color="inherit" />
      ) : (
        <Avatar
          alt="UserAvatar"
          src={avatarUrl}
          sx={{ width: size, height: size }}
          variant={variant}
        />
      )}
    </Box>
  );
};

export default DownloadUserUrl;
