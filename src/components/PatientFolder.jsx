import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from 'react';
import {
  Box,
  Button,
  Typography,
  TextField,
  IconButton,
  AppBar,
  Toolbar,
  CssBaseline,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';
import ReactQuill, { Quill } from 'react-quill-new'; //{ Quill }
//import Quill from 'quill';
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers';
import 'react-quill-new/dist/quill.snow.css';
import { useParams } from 'react-router';
import supabase from '../config/supabaseClient';
import './quillnotes.css';
import ImageResize from '@mgreminger/quill-image-resize-module';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import MoreIcon from '@mui/icons-material/MoreVert';

const PatientFolder = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [name, setName] = useState('');
  const [noteDate, setNoteDate] = useState('');
  const [content, setContent] = useState([]);
  const quillRef = useRef();
  const { notesID } = useParams();

  Quill.register('modules/imageResize', ImageResize);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const { data, error } = await supabase
          .from('notes')
          .select(`note_id, content, date, name`)
          .eq('id', notesID)
          .single();
        //console.log(JSON.stringify(data, null, 2));
        if (data) {
          console.log(data);
          setName(data.name);
          setNoteDate(data.date);
          setContent(data.content);
        } else {
          console.log(error);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchNotes();
  }, []);

  const imageHandler = useCallback(() => {
    //create an input element of type 'file'
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    //When the file is selected
    input.onchange = async () => {
      const file = input.files[0];
      const filePath = `${Date.now()}-${file.name}`;
      const { data, error } = await supabase.storage
        .from('xrays')
        .upload(`images/${filePath}`, file, {
          cacheControl: '3600',
          upsert: false,
        });
      if (error) {
        console.log('Upload Error', error);
        return;
      }
      const { data: publicUrlData } = supabase.storage
        .from('xrays')
        .getPublicUrl(`images/${filePath}`, {});

      const publicUrl = publicUrlData.publicUrl;

      const editor = quillRef.current.getEditor();
      const range = editor.getSelection();
      editor.insertEmbed(range.index, 'image', publicUrl);
    };
  }, []);

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          [{ font: [] }],
          ['bold', 'italic', 'underline', 'blockquote', 'strike'],
          [{ color: [] }, { background: [] }],

          [{ align: [] }],
          [
            { list: 'ordered' },
            { list: 'bullet' },
            { indent: '-1' },
            { indent: '+1' },
          ],
          ['link', 'image'],
          ['clean'],
        ],

        imageResize: {
          modules: ['Resize', 'DisplaySize'],
          minWidth: 13,
          keyboardSizeDelta: 10,
        },

        handlers: {
          image: imageHandler,
        },
      },
      clipboard: {
        matchVistual: true,
      },
    }),
    [imageHandler]
  );

  const formats = [
    'header',
    'bold',
    'italic',
    'underline',
    'strike',
    'blockquote',
    'list',
    'bullet',
    'indent',
    'link',
    'image',
    'color',
    'clean',
    'align',
    'background',
  ];
  const handleSave = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from('notes')
      .update({
        //noteid: patientFolder.id,
        date: noteDate, //patientFolder.date,
        name: name, //patientFolder.name,
        content: content, //patientFolder.patientNotes,
      })
      .eq('id', notesID);

    //.select();
    //upsert or update data in the patients table using their notesID. View 'PatientAccount' for reference
    if (error) {
      console.log('there was an error', error);
    } else {
      console.log('update was successful', data);
    }
  };

  const handlePrev = () => {
    if (currentIndex === 0) {
      setCurrentIndex(currentIndex);
    } else {
      setCurrentIndex((prev) => prev - 1);
      setContent(content);
    }
  };

  const handleNext = () => {
    if (currentIndex === transformedNotes.length - 1) {
      const updatedNotes = [...content, ''];
      //const newArr = { ...notes, folderText: updatedNotes };
      //setNotes(newArr);
      setContent(updatedNotes);
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const transformedNotes = content.map((page, index) => (
    <ReactQuill
      ref={quillRef}
      style={{ height: '500px', marginBottom: '20px' }}
      formats={formats}
      modules={modules}
      theme="snow"
      key={index}
      value={page}
      onChange={(newContent) => {
        const updatedPages = [...content];
        updatedPages[currentIndex] = newContent;
        //setNotes({ ...notes, folderText: updatedPages });
        setContent(updatedPages);
      }}
    />
  ));

  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMoreActionEl, setMobileMoreAnchorEl] = useState(null);

  const isMenuOpen = Boolean(anchorEl);
  const IsMobileMenuOpen = Boolean(mobileMoreActionEl);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    handleMobileMenuClose();
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMoreAnchorEl(event.currentTarget);
  };

  const mobileMenuId = 'primary-search-account-menu-mobile';

  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreActionEl}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      id={mobileMenuId}
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      open={IsMobileMenuOpen}
      onClose={handleMobileMenuClose}
    >
      <MenuItem>
        <TextField
          label="Name"
          variant="filled"
          size="small"
          //value={notes.name}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          color="secondary"
        />
      </MenuItem>

      <MenuItem>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DateTimePicker
            viewRenderers={{
              hours: renderTimeViewClock,
              minutes: renderTimeViewClock,
              seconds: renderTimeViewClock,
            }}
            //{/*{ flexGrow: 1, textAlign: 'center', color: 'white' }*/}
            label="Date"
            value={noteDate ? dayjs(noteDate) : null}
            onChange={(newDate) => {
              setNoteDate(newDate.toISOString());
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
          />
        </LocalizationProvider>
      </MenuItem>
      <MenuItem>
        <IconButton
          color="inherit"
          onClick={handlePrev}
          //disabled={transformedNotes === 0}
        >
          <ArrowBackIcon />
        </IconButton>
      </MenuItem>
      <MenuItem>
        <Typography>Page {currentIndex}</Typography>
      </MenuItem>
      <MenuItem>
        <IconButton color="inherit" onClick={handleNext}>
          <ArrowForwardIcon />
        </IconButton>
      </MenuItem>
    </Menu>
  );
  return (
    <Box sx={{ flexGrow: 1, paddingLeft: 9 }}>
      <Toolbar />
      <CssBaseline />

      <form onSubmit={handleSave}>
        <AppBar position="static">
          <Toolbar>
            <Button
              noWrap
              //sx={{ display: { xs: 'none', sm: 'block' } }}
              sx={{ mr: 2 }}
              variant="contained"
              startIcon={<SaveIcon />}
              edge="start"
              type="submit"
            >
              Save
            </Button>
            <Box sx={{ flexGrow: 1 }} />
            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
              <TextField
                label="Name"
                variant="filled"
                size="small"
                //value={notes.name}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                sx={{
                  '& .MuiInputBase-input': {
                    // Target the input element within the TextField
                    color: 'white', // Set the desired text color
                    flexGrow: 1,
                    //width: {xs: '100%', sm:'20%', md: '300px'}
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
                  value={noteDate ? dayjs(noteDate) : null}
                  onChange={(newDate) => {
                    setNoteDate(newDate.toISOString());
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
              <Typography sx={{ paddingTop: 1.5 }}>
                Page {currentIndex}
              </Typography>
              <IconButton color="inherit" onClick={handleNext}>
                <ArrowForwardIcon />
              </IconButton>
            </Box>
            <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                size="large"
                aria-label="show more"
                aria-controls={mobileMenuId}
                aria-haspopup="true"
                onClick={handleMobileMenuOpen}
                color="inherit"
              >
                <MoreIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>
        {renderMobileMenu}
        <Box>{transformedNotes[currentIndex]}</Box>
      </form>
    </Box>
  );
};

export default PatientFolder;
