import { useState, useEffect, useRef } from 'react';
import supabase from '../config/supabaseClient';
import { useCalendarApp, ScheduleXCalendar } from '@schedule-x/react';
import { createEventsServicePlugin } from '@schedule-x/events-service';
import { createEventModalPlugin } from '@schedule-x/event-modal';
import {
  createViewMonthGrid,
  createViewWeek,
  createViewDay,
  createViewMonthAgenda,
} from '@schedule-x/calendar';
import '@schedule-x/theme-default/dist/index.css';
import './calendar.css';
import {
  Dialog,
  DialogTitle,
  DialogActions,
  DialogContent,
  DialogContentText,
  TextField,
  Toolbar,
  Button,
  Stack,
  Box,
  Typography,
} from '@mui/material';
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers';
import CustomComponents from './CustomComponents.jsx';
import { useNavigate, useParams } from 'react-router';
import en from 'dayjs/locale/en';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Calendar() {
  const eventsService = useState(() => createEventsServicePlugin())[0];
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const { patientId, dentistId } = useParams();
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchedEvents = async () => {
      try {
        const { error, data } = await supabase
          .from('appointment')
          .select(`id, name, title, start, end, description`);
        if (error) {
          console.log(error);
        } else {
          console.log(data);
          eventsService.set(data);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchedEvents();
  }, []);

  const customComponents = {
    timeGridEvent: CustomComponents,
  };

  const handleEditClose = () => {
    setId(''),
      setName(''),
      setTitle(''),
      setStart(''),
      setEnd(''),
      setDescription(''),
      setOpen(false);
    setEditOpen(!editOpen);
  };
  const eventModal = createEventModalPlugin();
  const calendar = useCalendarApp({
    views: [
      createViewDay(),
      createViewMonthGrid(),
      createViewWeek(),
      createViewMonthAgenda(),
    ],

    callbacks: {
      onDoubleClickDate(date) {
        setStart(date);
        setEnd(date);
        setEditOpen(true);
      },
      onDoubleClickDateTime(date) {
        setStart(date);
        setEnd(date);
        setEditOpen(true);
      },
    },
    plugins: [eventsService, eventModal],
  });

  const handleOpenClick = () => {
    setOpen(true);
    setId(crypto.randomUUID());
  };

  const handleClose = () => {
    setId(''),
      setName(''),
      setTitle(''),
      setStart(''),
      setEnd(''),
      setDescription(''),
      setOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!id || !name || !title || !start || !end || !description) {
      setFormError('Please fill in all the fields correctly');
      return;
    }
    const calendarEvent = {
      id: id,
      name: name,
      title: title,
      start: dayjs(start).format('YYYY-MM-DD HH:mm'),
      end: dayjs(end).format('YYYY-MM-DD HH:mm'),
      description: description,
      patientId: patientId,
      dentistId: dentistId,
      status: false,
    };
    const { data, error } = await supabase
      .from('appointment')
      .insert(calendarEvent)
      .select()
      .single();
    //.select();
    if (error) {
      console.log('Error', error);
    } else {
      //console.log('Insert Successful', data);
      setFormError(null);
      // eventsService.add(calendarEvent);
      eventsService.add(data);
      navigate('/sidebarnav/calendar');
    }

    handleClose();
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const editCalendarEvent = {
      id: id,
      name: name,
      title: title,
      start: dayjs(start).format('YYYY-MM-DD HH:mm'),
      end: dayjs(end).format('YYYY-MM-DD HH:mm'),
      description: description,
      patientId: patientId,
      dentistId: dentistId,
      status: false,
    };

    const { data, error } = await supabase
      .from('appointment')
      .update({ start: editCalendarEvent.start, end: editCalendarEvent.end })
      .eq('patientId', patientId)
      .select()
      .single();
    if (error) {
      console.log('Error', error);
      toast.error('Update Error', {
        position: 'top-right',
      });
    } else {
      //console.log(data);
      toast.success('Update Successful', {
        position: 'top-right',
      });
      eventsService.update(data);
      navigate('/sidebarnav/calendar');
    }
    handleEditClose();
  };
  return (
    <Box
      sx={{
        flexGrow: 1,
        paddingLeft: 8,
        width: '50%',
      }}
    >
      <Toolbar />
      <Button
        variant="contained"
        onClick={handleOpenClick}
        sx={{ marginBottom: 1 }}
      >
        Book An Appointment
      </Button>
      <Dialog maxWidth="sm" open={open} onClose={handleClose}>
        <form onSubmit={handleSubmit}>
          <DialogTitle>Book An Appointment</DialogTitle>
          <DialogContent>
            <Stack spacing={1} margin={1}>
              <TextField
                label="Name"
                variant="outlined"
                size="small"
                /*value={appointments.name}
                onChange={(events) => {
                  setAppointment({
                    ...appointments,
                    name: events.target.value,
                  });
                }}*/
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <TextField
                label="Title"
                variant="outlined"
                size="small"
                /*value={appointments.title}
                onChange={(events) => {
                  setAppointment({
                    ...appointments,
                    title: events.target.value,
                  });
                }}*/
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateTimePicker
                  label="Start"
                  viewRenderers={{
                    hours: renderTimeViewClock,
                    minutes: renderTimeViewClock,
                    seconds: renderTimeViewClock,
                  }}
                  /*value={appointments.start ? dayjs(appointments.start) : null}
                  onChange={(newAppointment) => {
                    if (newAppointment) {
                      setAppointment((prev) => ({
                        ...prev,
                        start: newAppointment.toISOString(),
                      }));
                    } else {
                      setAppointment((prev) => ({
                        ...prev,
                        start: '',
                      }));
                    }
                  }}*/
                  value={start ? dayjs(start) : null}
                  onChange={(startAppointment) =>
                    setStart(startAppointment.toISOString())
                  }
                  slotProps={{
                    textField: { size: 'small' },
                    openPickerIcon: {
                      color: 'primary',
                    },
                  }}
                />
                <DateTimePicker
                  label="End"
                  viewRenderers={{
                    hours: renderTimeViewClock,
                    minutes: renderTimeViewClock,
                    seconds: renderTimeViewClock,
                  }}
                  /*value={appointments.end ? dayjs(appointments.end) : null}
                  onChange={(endAppointment) => {
                    if (endAppointment) {
                      setAppointment((newprev) => ({
                        ...newprev,
                        end: endAppointment.toISOString(),
                      }));
                    } else {
                      setAppointment((newprev) => ({
                        ...newprev,
                        end: '',
                      }));
                    }
                  }}*/
                  value={end ? dayjs(end) : null}
                  onChange={(endAppointment) =>
                    setEnd(endAppointment.toISOString())
                  }
                  slotProps={{
                    textField: { size: 'small' },
                    openPickerIcon: {
                      color: 'primary',
                    },
                  }}
                />
              </LocalizationProvider>
              <TextField
                label="Add Description"
                variant="outlined"
                size="small"
                /*value={appointments.description}
                onChange={(events) => {
                  setAppointment({
                    ...appointments,
                    description: events.target.value,
                  });
                }}*/
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Stack>
            <DialogActions>
              <Button variant="contained" onClick={handleClose} color="error">
                Cancel
              </Button>
              <Button variant="contained" type="submit" color="success">
                Save
              </Button>
            </DialogActions>
          </DialogContent>
          {formError && <Typography>{formError}</Typography>}
        </form>
      </Dialog>

      <Dialog
        open={editOpen}
        onClose={handleEditClose}
        maxWidth="sm"
        sx={{ p: 1 }}
      >
        <form onSubmit={handleEditSubmit}>
          <DialogTitle>Edit Appointment</DialogTitle>

          <Box>
            {' '}
            <DialogContent>
              <Stack direction="row" spacing={2}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    label="Start"
                    viewRenderers={{
                      hours: renderTimeViewClock,
                      minutes: renderTimeViewClock,
                      seconds: renderTimeViewClock,
                    }}
                    slotProps={{
                      textField: { size: 'small' },
                      openPickerIcon: {
                        color: 'primary',
                      },
                    }}
                    value={start ? dayjs(start) : null}
                    /*onChange={(newAppointment) => {
                      if (newAppointment) {
                        setAppointment((prev) => ({
                          ...prev,
                          start: newAppointment.toISOString(),
                        }));
                      } else {
                        setAppointment((prev) => ({
                          ...prev,
                          start: '',
                        }));
                      }
                    }}*/
                    onChange={(startAppointment) =>
                      setStart(startAppointment.toISOString())
                    }
                  />
                  <DateTimePicker
                    label="End "
                    viewRenderers={{
                      hours: renderTimeViewClock,
                      minutes: renderTimeViewClock,
                      seconds: renderTimeViewClock,
                    }}
                    slotProps={{
                      textField: { size: 'small' },
                      openPickerIcon: {
                        color: 'primary',
                      },
                    }}
                    value={end ? dayjs(end) : null}
                    /*onChange={(endAppointment) => {
                      if (endAppointment) {
                        setAppointment((newprev) => ({
                          ...newprev,
                          end: endAppointment.toISOString(),
                        }));
                      } else {
                        setAppointment((newprev) => ({
                          ...newprev,
                          end: '',
                        }));
                      }
                    }}*/
                    onChange={(startAppointment) =>
                      setEnd(startAppointment.toISOString())
                    }
                  />
                </LocalizationProvider>
              </Stack>
            </DialogContent>
          </Box>
          <DialogActions>
            <Button variant="contained" color="success" type="submit">
              Save
            </Button>
            <Button variant="contained" onClick={handleEditClose} color="error">
              Cancel
            </Button>
          </DialogActions>
        </form>
      </Dialog>
      <Box
        sx={{
          width: {
            xs: 0,
            sm: 600,
            md: 900,
            lg: 1200,
            xl: 1536,
          },
        }}
      >
        <ScheduleXCalendar
          customComponents={customComponents} //customModalComponent
          calendarApp={calendar}
        />
      </Box>
      <ToastContainer />
    </Box>
  );
}

export default Calendar;

/**
   * <Box
        sx={{
          //display: 'flex',
          flexGrow: 1,
          width: {
            xs: 0,
            sm: 600,
            md: 900,
            lg: 1200,
            xl: 1536,
          },
        }}
      >
       </Box>
   * 
   */
