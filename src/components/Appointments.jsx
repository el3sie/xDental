import { useState, useEffect, useRef } from 'react';
import { Box, Toolbar, Typography, IconButton } from '@mui/material';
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
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Appointments() {
  const [fetchedData, setFetchedData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rowModesModel, setRowModesModel] = useState({});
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
      //console.log(data[0].dentist.fullname);
      console.log(data);
      setFetchedData(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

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
      .eq('patientId', newRow.id)
      .select()
      .single();
    if (error) {
      toast.error('Update Fail', { position: 'top-right' });
    } else {
      toast.success('Update Successful', {
        position: 'top-right',
      });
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
        return dayjs(value, 'YYYY-MM-DD hh:mm');
      }
      return '';
    },
    valueFormatter: (value) => {
      if (value) {
        return dayjs(value).format('YYYY-MM-DD HH:mm');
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
        return dayjs(value, 'YYYY-MM-DD hh:mm');
      }
      return '';
    },
    valueFormatter: (value) => {
      if (value) {
        return dayjs(value).format('YYYY-MM-DD HH:mm');
      }
      return '';
    },
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'title', headerName: 'Title', width: 150 },
    {
      field: 'start',
      ...startDateTimeColumnType,
      resizable: false,
      headerName: 'Start',
      editable: true,
      width: 150,
    },
    {
      field: 'end',
      ...endDateTimeColumnType,
      resizable: false,
      headerName: 'End',
      editable: true,
      width: 150,
    },
    { field: 'description', headerName: 'Description', width: 150 },
    { field: 'dentist', headerName: 'Dentist', width: 150 },
    {
      field: 'status',
      type: 'boolean',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => {
        return (
          <Typography sx={{ color: params.value ? 'green' : 'red' }}>
            {params.value ? 'Confirmed' : 'Pending'}
          </Typography>
        );
      },
    },
    {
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
    },
  ];
  console.log(fetchedData);

  const rows = fetchedData.map((rowItems) => ({
    id: rowItems.id,
    name: rowItems.patients.fullname,
    title: rowItems.title,
    start: rowItems.start,
    end: rowItems.end,
    description: rowItems.description,
    dentist: `${rowItems.dentist.title}. ${rowItems.dentist.fullname}`,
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
      <Typography sx={{ marginBottom: 2 }}>Dentists Appointments</Typography>
      {loading ? (
        <CircularProgress size="30px" color="inherit" />
      ) : (
        <Box
          sx={{
            height: 400,
            width: '100%',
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
      <ToastContainer />
    </Box>
  );
}
