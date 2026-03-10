//component for holding individual notes the contents of the note, title, footer etc
// structure of the note
import React, { useState, useEffect, useRef } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';  
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers'; 
import supabase from '../config/supabaseClient';
import { useParams } from 'react-router';

const Folder = () => {
  const [notes, setNotes] = useState({ 
    //id: crypto.randomUUID(),
    uid: '',
    folderText: [
      '',//This is my First notes app
      //'This is my Second notes app',
      //'This is my Third notes app',
    ],
    date: '',
    name: '', //Alexander Elesie
  });
  console.log(notes.uid);
  const [currentIndex, setCurrentIndex] = useState(0);

  const characterLimit = 1973;
  const lines = notes.folderText[currentIndex].length;
  console.log(lines);
  const { notesID } = useParams();
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const { data, error } = await supabase
          .from('notes')
          .select(`note_id, content, date, name`)
          .eq('id', notesID)
          .single();
        console.log(JSON.stringify(data, null, 2));
        if (data) {
          console.log(data);
          const fetchedPatientsNotes = {
            uid: data.note_id,
            folderText: data.content,
            date: data.date,
            name: data.name,
          };
          setNotes(fetchedPatientsNotes);
        } else {
          console.log(error);
        }
      } catch (error) {
        console.log(error);
      }
    }; 
    fetchNotes();
  }, []);
  const handleNoteChange = (event, index) => {
    /*const getcurrentText = (notes.folderText[currentIndex] =
      event.target.value);
    const updateCurretText = { ...notes, [notes.folderText]: getcurrentText };
    const getCurrentLength = updateCurretText.folderText[currentIndex].length;
    if (getCurrentLength <= characterLimit) {
      setNotes(updateCurretText);
    } else {
      setNotes(notes.folderText[currentIndex]);
      //console.log('page full');
    }*/
    const newValue = event.target.value;
    if (newValue.length > characterLimit) {
      console.log('exceeds limit');
    } else {
      const updatedPages = [...notes.folderText];
      updatedPages[index] = newValue;
      const updatedNote = {
        ...notes,
        folderText: updatedPages,
      };
      setNotes(updatedNote);
    }
  };

  const nameInput = (event) => {
    const getNameInput = (notes.name = event.target.value);
    const updateText = { ...notes, name: getNameInput };
    setNotes(updateText);
  };

  const transformedNotes = notes.folderText.map((newnote, index) => (
    <TextField
      key={index}
      multiline
      minRows={20}
      sx={{
        width: '100%',
        bgcolor: 'beige',
        marginRight: 'auto',
        marginLeft: 'auto',
        flexGrow: 0,
        p: 2,
        borderColor: 'white',
      }}
      value={newnote}
      onChange={(event) => handleNoteChange(event, index)}
    />
  ));

  //console.log(notes.folderText[currentIndex]);
  //const minusLast = notes.folderText[currentIndex].length - 1;
  //console.log(minusLast);

  //const getCurrentLength = notes.folderText[currentIndex].length - lines;

  const handlePrev = () => {
    if (currentIndex === 0) {
      setCurrentIndex(currentIndex);
    } else {
      setCurrentIndex((prev) => prev - 1);
      setNotes(notes);
    }
  };

  const saveNotes = async (e) => {
    //save all notes as a single entry inside the db
    e.preventDefault();
    const patientFolder = {
      //id: notes.uid,
      date: dayjs(notes.date).format('YYYY-MM-DD HH:mm'),
      name: notes.name,
      patientNotes: notes.folderText,
    };
    const { data, error } = await supabase
      .from('notes')
      .update({
        //noteid: patientFolder.id,
        date: patientFolder.date,
        name: patientFolder.name,
        content: patientFolder.patientNotes,
      })
      .eq('id', notesID);
    //.select();
    //upsert or update data in the patients table using their notesID. View 'PatientAccount' for reference
    if (error) {
      console.log('there was an error', error);
    } else {
      console.log('update was successful', data);
      /*const returnedFolder = data.map((notesItem) => ({
        id: notesItem.id,
        date: notesItem.date,
        name: notesItem.name,
        folderText: notesItem.patientsNotes,
      }));*/
    }
  };
  const handleNext = () => {
    if (currentIndex === transformedNotes.length - 1) {
      const updatedNotes = [...notes.folderText, ''];
      const newArr = { ...notes, folderText: updatedNotes };
      setNotes(newArr);
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <>
      <Box sx={{ flexGrow: 1, p: 10 }}>
        <form onSubmit={saveNotes}>
          <AppBar position="static">
            <Toolbar>
              <Box>
                <Button
                  sx={{ mr: 2 }}
                  variant="contained"
                  startIcon={<SaveIcon />}
                  edge="start"
                  type="submit"
                >
                  Save
                </Button>
              </Box>
              
              <TextField
                label="Name"
                variant="filled"
                size="small"
                value={notes.name}
                onChange={nameInput}
                sx={{
                  '& .MuiInputBase-input': {
                    // Target the input element within the TextField
                    color: 'white', // Set the desired text color
                    flexGrow: 1,
                  },

                  '& .MuiInputLabel-filled': {
                    color: 'white',
                    fontWeight: 'bold',
                  },
                }}
                color="secondary"
              />
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateTimePicker
                  viewRenderers={{
                    hours: renderTimeViewClock,
                    minutes: renderTimeViewClock,
                    seconds: renderTimeViewClock,
                  }}
                  //{/*{ flexGrow: 1, textAlign: 'center', color: 'white' }*/}
                  label="Date"
                  value={notes.date ? dayjs(notes.date) : null}
                  onChange={(newAppointment) => {
                    if (newAppointment) {
                      setNotes((prev) => ({
                        ...prev,
                        date: newAppointment.toISOString(),
                      }));
                    } else {
                      setNotes((prev) => ({
                        ...prev,
                        date: '',
                      }));
                    }
                  }}
                  slotProps={{
                    openPickerIcon: { fontSize: 'small' },
                    openPickerButton: { sx: { color: 'white' } },
                    textField: {
                      variant: 'filled',
                      color: 'secondary',
                      size: 'small',
                    },
                  }}
                  sx={{
                    '& .MuiPickersInputBase-root': {
                      // Target the input element within the TextField
                      color: 'white', // Set the desired text color
                      //width: '70%',
                    },
                    '& .MuiInputLabel-filled': {
                      color: 'white',
                      fontWeight: 'bold',
                    },
                    flexGrow: 1,

                    width: '10%',
                    marginLeft: 5,
                  }}
                />
              </LocalizationProvider>

              <IconButton
                color="inherit"
                onClick={handlePrev}
                //disabled={transformedNotes === 0}
              >
                <ArrowBackIcon />
              </IconButton>
              <Typography>Page {currentIndex}</Typography>
              <IconButton color="inherit" onClick={handleNext}>
                <ArrowForwardIcon />
              </IconButton>
            </Toolbar>
          </AppBar>

          <Box component="main" sx={{ p: 3, bgcolor: 'beige', height: 550 }}>
            {transformedNotes[currentIndex]}
          </Box>
        </form>

        <Typography sx={{ marginTop: 2, fontWeight: 'bold' }}>
          {characterLimit - lines} Remaining
        </Typography>
      </Box>
    </>
  );
};

export default Folder;
// Auto generate new notes/folders for new patients
