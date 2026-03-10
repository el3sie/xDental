import React, { useState, useEffect } from 'react';
import {
  Box,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Grid,
  Button,
  Card,
  CardContent,
} from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';

import supabase from '../config/supabaseClient';
import { useNavigate } from 'react-router';
const Drawer = () => {
  const [drawer, setDrawer] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    const getNotes = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('notes')
          .select(`id,name, date`)
          .order('created_at', { ascending: true });
        ///console.log(JSON.stringify(data, null, 2));
        if (data) {
          console.log(data);
          const patientFolders = data.map((individualnotes) => ({
            folderID: individualnotes.id,
            noteDate: individualnotes.date,
            name: individualnotes.name,
            //noteID: individualnotes.notesID,
          }));
          setDrawer(patientFolders);
        } else {
          console.log(error);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getNotes();
  }, []);

  console.log(drawer);
  const dedicatedNotes = (notesID) => {
    //navigate(`/sidebarnav/folder/${notesID}`);
    navigate(`/sidebarnav/patientFolder/${notesID}`);
  };
  const folderDrawer = (
    <CardContent>
      <Grid
        container
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 4, sm: 8, md: 12 }}
      >
        {drawer.map((reference) => (
          <Grid
            key={reference.folderID}
            size={{ mobile: 0, tablet: 640, laptop: 1024, desktop: 1200 }}
          >
            <Button onClick={() => dedicatedNotes(reference.folderID)}>
              {reference.name}'s Folder
            </Button>
            {/* <Typography>{reference.name}</Typography>*/}
          </Grid>
        ))}
      </Grid>
    </CardContent>
  );

  return (
    <Box component="main" sx={{ flexGrow: 1, paddingLeft: 9 }}>
      <Toolbar />
      <Typography sx={{ marginBottom: 2 }}>Patient Folders</Typography>
      {loading ? (
        <CircularProgress size="30px" color="inherit" />
      ) : (
        <Card>{folderDrawer}</Card>
      )}
    </Box>
  );
};
export default Drawer;

