import { useState, useEffect, useRef } from 'react';
import {
  Box,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Switch,
} from '@mui/material';
import { useNavigate, Outlet } from 'react-router';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import dayjs from 'dayjs';
import 'dayjs/locale/en';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import useEnhancedEffect from '@mui/utils/useEnhancedEffect';
import {
  DataGrid,
  GridRowModes,
  GridActionsCellItem,
  GridRowEditStopReasons,
  GRID_DATETIME_COL_DEF,
  useGridApiContext,
} from '@mui/x-data-grid';
import CircularProgress from '@mui/material/CircularProgress';

import supabase from '../config/supabaseClient';
import { useParams } from 'react-router';

export default function Appointments() {
  const [fetchedData, setFetchedData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rowModesModel, setRowModesModel] = useState({});
  //const [iscompleted, setIsCompleted] = useState(false);
  //const ref = useRef(null)
  const navigate = useNavigate();

  //const {dentistId} = useParams()
  useEffect(() => {
    fetched();
  }, []);
  async function fetched() {
    try {
      setLoading(true);
      const { data } = await supabase
        .from('appointment')
        .select(
          `id, name, title, start, end, description, dentistId, dentist(title,fullname), patientId, patients(fullname),status`
        )
        .order('created_at', { ascending: true });
      console.log(data[0].dentist.fullname);
      console.log(data);
      const displayAppointments = data.map((item) => ({
        id: item.id,
        //id: item.patientId,
        //id: item.pid,
        name: item.name,
        title: item.title,
        start: item.start,
        end: item.end,
        description: item.description,
        dentistname: item.dentist,
        patientsFullName: item.patients,
        status: item.status,
      }));
      setFetchedData(displayAppointments);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  const dedicatedCalendar = async (patientId, dentistId) => {
    //navigate(`/sidebarnav/calendar/${patientId}`);
    navigate(`/sidebarnav/calendar/${patientId}/${dentistId}`);
    // console.log(session.user.id);
    console.log(patientId);
  };

  const handleAppointmentStatus = async (id, value) => {
    //console.log(id, value);
    setFetchedData(
      fetchedData.map((changedStatus) => {
        if (changedStatus.id === id) {
          return { ...changedStatus, status: value };
        } else {
          return changedStatus;
        }
      })
    );
    const { data, error } = await supabase
      .from('appointment')
      .update({ status: value })
      .eq('patientId', id);
    if (data) {
      console.log('update successful');
    } else {
      console.log(error);
    }
  };

  /*const renderStatus = (params) => {
    return <Switch checked={params.value} />;
  };*/

  //{params.value ? ' Finished' : 'Pending'}
  /* 
      <Button
        variant="contained"
        size="small"
        color={params.value ? 'success' : 'error'}
        sx={{ borderRadius: 3 }}
      >
        {params.value ? ' Finished' : 'Pending'}
      </Button>
       
      */
  /*const StatusEditInputCell = (props) => {
    const { id, value, field, hasFocus } = props;
    const apiRef = useGridApiContext();
    const ref = useRef(null);

    const handleStatusChange = async (event, newValue) => {
      console.log(newValue);
      apiRef.current.setEditCellValue({
        id,
        field,
        value: newValue,
      });

      //console.log(fetchedData);
      const { data, error } = await supabase
        .from('appointment')
        .update({ status: newValue })
        .eq('patientId', id);
      if (data) {
        console.log('update successful');
      } else {
        console.log(error);
      }
    };

    useEnhancedEffect(() => {
      if (hasFocus && ref.current) {
        const input = ref.current.querySelector(`input[value= "${value}"]`);
        input?.focus();
      }
    }, [hasFocus, value]);

    return (
      <Box sx={{ display: 'flex', alignItems: 'center', pr: 2 }}>
        <Switch checked={value} onChange={handleStatusChange} />
      </Box>
    );
  };*/

  /*const renderStatusEditingInputCell = (params) => {
    return <StatusEditInputCell {...params} />;
  };*/
  function GridEditDateCell({ id, field, value, colDef, hasFocus }) {
    const apiRef = useGridApiContext();
    const inputRef = useRef(null);
    const Component = colDef.type === 'dateTime' ? DateTimePicker : null;

    const handleChange = (newValue) => {
      apiRef.current.setEditCellValue({
        id,
        field,
        value: newValue,
      });
    };

    useEnhancedEffect(() => {
      if (hasFocus) {
        inputRef.current.focus();
      }
    }, [hasFocus]);

    return (
      <Component
        value={value}
        autoFocus
        onChange={handleChange}
        slotProps={{
          textField: {
            inputRef,
            variant: 'standard',
            fullWidth: true,
            sx: {
              padding: '0 9px',
              justifyContent: 'center',
            },
            InputProps: {
              disableUnderline: true,
              sx: { fontSize: 'inherit' },
            },
          },
        }}
      />
    );
  }
  //Edit Row: Editing data within each row

  const handleEditClick = (id) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
  };

  //Save Row: Saving edited data within a row
  const handleSaveClick = (id) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.View } });
  };

  // Cancel Row: Cancel changes made to the edited data if not saved
  const handleCancelClick = (id) => () => {
    setRowModesModel({
      ...rowModesModel,
      [id]: { mode: GridRowModes.View, ignoreModifications: true },
    });
  };

  const processRowUpdate = async (newRow) => {
    const { data, error } = await supabase
      .from('appointment')
      .update({
        start: dayjs(newRow.start).format('YYYY-MM-DD HH:mm'),
        end: dayjs(newRow.end).format('YYYY-MM-DD HH:mm'),
      })
      .eq('id', newRow.id);
    if (error) {
      console.log('update fail', error);
    }
    const updatedRow = { ...newRow, isNew: false };
    setFetchedData(
      fetchedData.map((rowData) =>
        rowData.id === newRow.id ? updatedRow : rowData
      )
    );
    return updatedRow;
  };

  const handleRowEditStop = (params, event) => {
    if (params.reason === GridRowEditStopReasons.rowFocusOut) {
      event.defaultMuiPrevented = true;
    }
  };

  const handleRowModesModelChange = (newRowModesModel) => {
    setRowModesModel(newRowModesModel);
  };

  const startDateTimeColumnType = {
    ...GRID_DATETIME_COL_DEF,
    //resizable: false,
    renderEditCell: (params) => {
      return <GridEditDateCell {...params} />;
    },
    valueGetter: (value) => {
      if (value) {
        return dayjs(value, 'YYYY/MM/DD hh:mm');
      }
      return '';
    },
    valueFormatter: (value) => {
      if (value) {
        return dayjs(value).format('YYYY/MM/DD HH:mm');
      }
      return '';
    },
  };

  const endDateTimeColumnType = {
    ...GRID_DATETIME_COL_DEF,
    //resizable: false,
    renderEditCell: (params) => {
      return <GridEditDateCell {...params} />;
    },
    valueGetter: (value) => {
      if (value) {
        return dayjs(value, 'YYYY/MM/DD hh:mm');
      }
      return '';
    },
    valueFormatter: (value) => {
      if (value) {
        return dayjs(value).format('YYYY/MM/DD HH:mm');
      }
      return '';
    },
  };

  const completeDateTimeColumnType = {
    ...GRID_DATETIME_COL_DEF,
    //resizable: false,
    renderEditCell: (params) => {
      return <GridEditDateCell {...params} />;
    },
    valueGetter: (value) => {
      if (value) {
        return dayjs(value, 'YYYY/MM/DD hh:mm');
      }
      return '';
    },
    valueFormatter: (value) => {
      if (value) {
        return dayjs(value).format('YYYY/MM/DD HH:mm');
      }
      return '';
    },
  };

  const columns = [
    { field: 'id', headerName: 'PID', width: 90 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'title', headerName: 'Title', width: 150 },
    {
      field: 'start', //'start',
      ...startDateTimeColumnType,
      resizable: true,
      headerName: 'Start', //'Start',
      //editable: true,
      width: 150,
    },
    {
      field: 'end',
      ...endDateTimeColumnType,
      resizable: true,
      headerName: 'End',
      //editable: true,
      width: 150,
    },
    { field: 'description', headerName: 'Description', width: 150 },
    { field: 'dentist', headerName: 'Dentist', width: 150 },
    /*{
      field: 'status',
      headerName: 'Status',
      display: 'flex',
      renderCell: renderStatus,
      renderEditCell: renderStatusEditingInputCell,
      editable: true,
      width: 120,
      type: 'boolean',
    },*/
    {
      field: 'status', // actions
      headerName: 'Status',
      width: 130,
      renderCell: (params) => {
        const handleButtonClick = (event) => {
          event.stopPropagation(); // Prevent row selection when clicking the button
          //alert(`Button clicked for row ID: ${params.row.id}`);
          //dedicatedCalendar(params.row.id);
          handleAppointmentStatus(params.row.id, !params.row.status);
          //Perform futher actions with params.row data
        };
        return (
          <Button
            variant="contained"
            size="small"
            onClick={handleButtonClick}
            color={params.row.status ? 'success' : 'error'}
            sx={{ borderRadius: 3 }}
          >
            {params.row.status ? 'Confirmed' : 'Pending'}
          </Button>
        );
      },
    },
    {
      field: 'reschedule', // actions
      headerName: 'Reschedule',
      width: 150,
      renderCell: (params) => {
        const handleButtonClick = (event) => {
          event.stopPropagation(); // Prevent row selection when clicking the button
          //alert(`Button clicked for row ID: ${params.row.id}`);
          dedicatedCalendar(params.row.id);
          //Perform futher actions with params.row data
        };
        return (
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={handleButtonClick}
          >
            Reschedule
          </Button>
        );
      },
    },
  ];
  //If iscompleted === true, 'Completed' will render, if iscompleted is false 'Pending' will render

  console.log(fetchedData);
  const rows = fetchedData.map((rowItems) => ({
    id: rowItems.id,
    name: rowItems.patientsFullName.fullname,
    title: rowItems.title,
    start: rowItems.start,
    end: rowItems.end,
    description: rowItems.description,
    dentist: `${rowItems.dentistname.title}. ${rowItems.dentistname.fullname}`,
    status: rowItems.status,
  }));

  const handleRowSelection = (id) => {
    console.log(id);
  };
  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        paddingLeft: 9,
        /*paddingLeft:0*/
        width: {
          xs: 0,
          sm: 600,
          md: 900,
          lg: 1200,
          xl: 1536,
        },
      }}
    >
      <Toolbar />
      <Box
        sx={{
          marginTop: 4,
        }}
      >
        <Typography sx={{ marginBottom: 2 }}>Patients Appointments</Typography>
        {loading ? (
          <CircularProgress size="30px" color="inherit" />
        ) : (
          <Box
            sx={{
              height: 400,
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
            }}
          >
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DataGrid
                rows={rows}
                columns={columns}
                editMode="row"
                rowModesModel={rowModesModel}
                onRowModesModelChange={handleRowModesModelChange}
                onRowEditStop={handleRowEditStop}
                processRowUpdate={processRowUpdate}
                initialState={{
                  pagination: { paginationModel: { pageSize: 5 } },
                }}
                pageSizeOptions={[5]}
                checkboxSelection
                disableRowSelectionOnClick
                onRowSelectionModelChange={(id) => handleRowSelection(id)}
              />
            </LocalizationProvider>
          </Box>
        )}
      </Box>
    </Box>
  );
}

/*import { Box, Toolbar, Typography } from '@mui/material';

export default function Patients() {
  return (
    <Box component="main" sx={{ flexGrow: 1, paddingLeft: 5 }}>
      <Toolbar />
      <Typography sx={{ marginBottom: 2 }}>Hello There</Typography>
    </Box>
  );
}*/

/*{
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 100,
      cellClassName: 'actions',
      getActions: ({ id }) => {
        const isInEditMode = rowModesModel[id]?.mode === GridRowModes.Edit;
        if (isInEditMode) {
          return [
            <GridActionsCellItem
              icon={<SaveIcon />}
              label="Save"
              onClick={handleSaveClick(id)}
            />,
            <GridActionsCellItem
              icon={<CloseIcon />}
              label="Cancel"
              onClick={handleCancelClick(id)}
            />,
          ];
        }
        return [
          <GridActionsCellItem
            icon={<EditIcon />}
            label="Save"
            onClick={handleEditClick(id)}
          />,
        ];
      },
    },*/
