import React from 'react';
import { Box, Typography } from '@mui/material';
const Unauthorized = () => {
  return (
    <Box
      /* sx={{
        flexGrow: 1,
        p: 10,
        width: {
          mobileS: '100%',
          tablet: '50%',
          laptop: '33%',
        },
        fontSize: {
          mobileS: '14px',
          tablet: '16px',
          laptop: '18px',
        },
      }}*/
      component="main"
      sx={{ flexGrow: 1, padding: 9, width: { sm: `calc(100% - ${240}px)` } }}
    >
      <Typography sx={{ marginBottom: 2 }} variant="h3">
        HTTP Error 401: Unauthorized Access
      </Typography>
      <Typography>
        You have attempted to access a page for which you are not authorized.
      </Typography>
    </Box>
  );
};

export default Unauthorized;
