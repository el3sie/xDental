import { Box, ButtonBase, Avatar, Typography } from '@mui/material';
import React, { useState, useEffect } from 'react';
import supabase from '../config/supabaseClient';
//import './global.css'

const UserAvatar = ({ url, size, onUpload }) => {
  const [avatarUrl, setAvatarUrl] = useState(null);
  //const [uploading, setUploading] = useState(false);
  useEffect(() => {
    if (url) downloadImage(url);
  }, [url]);

  const downloadImage = async (path) => {
    try {
      const { data, error } = await supabase.storage
        .from('avatars')
        .download(path);
      if (error) {
        //alert('Error', error.message);
        throw error;
      }
      const url = URL.createObjectURL(data);
      setAvatarUrl(url);
    } catch (error) {
      alert('Error downloading image:', error.message);
    }
  };

  const uploadAvatar = async (event) => {
    try {
      const file = event.target.files?.[0];
      if (file) {
        //Read the file as a data URL
        const reader = new FileReader();
        reader.onload = () => {
          setAvatarUrl(reader.result);
        };
        reader.readAsDataURL(file);

        const filePath = `public/${Date.now()}-${file.name}`;
        //const filePath = `${Date.now()}-${file.name}`;

        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(filePath, file);

        if (uploadError) {
          throw uploadError;
        }
        onUpload(event, filePath);
      }
    } catch (error) {
      alert(error.message);
    }
  };
  /*const uploadAvatar = async (event) => {
    try {
      setUploading(true);
      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('You must select an image to upload');
      }
      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }
      onUpload(event, filePath);
    } catch (error) {
      alert('Error uploading Avatar')
      console.log(error);
    } finally {
      setUploading(false);
    }
  };*/
  return (
    <ButtonBase
      component="label"
      role={undefined}
      tabIndex={-1} // prevent label from tab focus
      aria-label="Avatar image"
      sx={{
        borderRadius: '40px',
        '&:has(:focus-visible)': {
          outline: '2px solid',
          outlineOffset: '2px',
        },
      }}
    >
      <Avatar
        alt="Upload new avatar"
        src={avatarUrl}
        sx={{ width: size, height: size }}
      />

      <input
        type="file"
        accept="image/*"
        style={{
          border: 0,
          clip: 'rect(0 0 0 0)',
          height: '1px',
          margin: '-1px',
          overflow: 'hidden',
          padding: 0,
          position: 'absolute',
          whiteSpace: 'nowrap',
          width: '1px',
        }}
        onChange={uploadAvatar}
      />
    </ButtonBase>
  );
};

export default UserAvatar;
