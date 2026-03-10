import React, { useState, useEffect } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  CssBaseline,
  Toolbar,
  List,
  Typography,
  Divider,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  IconButton,
  Menu,
  MenuItem,
  Collapse,
} from '@mui/material';
import EventIcon from '@mui/icons-material/Event'; // Calendar
import GroupIcon from '@mui/icons-material/Group'; // Patients
import GroupsIcon from '@mui/icons-material/Groups'; //Dentist
import PersonIcon from '@mui/icons-material/Person';
import Diversity3Icon from '@mui/icons-material/Diversity3';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import FolderIcon from '@mui/icons-material/Folder';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MenuIcon from '@mui/icons-material/Menu';
import {
  Link,
  NavLink,
  useNavigate,
  Routes,
  Route,
  Outlet,
} from 'react-router';
import supabase from '../config/supabaseClient';
import { userAuth } from './AuthContext';
import DownloadUserUrl from './DownloadUserUrl';
import PropTypes from 'prop-types';

export default function SidebarNav(props) {
  const [avatar_Url, setAvatarUrl] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [open, setOpen] = useState(true);
  let navigate = useNavigate();
  const { session } = userAuth();
  const userRole = session.user.user_metadata.role;
  const tableName = userRole === 'patient' ? 'patients' : 'dentist';
  const { window } = props;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };
  const navItems = [
    {
      text: 'Profiles',
      icon: <AssignmentIndIcon />,
      onClick: () => navigate('profiles'),
    },
    {
      text: 'Calendar',
      icon: <EventIcon />,
      onClick: () => navigate('calendar'),
    },
    ,
    {
      text: 'Patients',
      icon: <GroupIcon />,
      onClick: () => navigate('patients'),
    },

    {
      text: 'Account',
      icon: <PersonIcon />,
      onClick: () => navigate('account'),
    },
  ];

  const nestedList = [
    {
      text: 'Appointments',
      icon: <GroupsIcon />,
      onClick: () => navigate('/sidebarnav/appointments'),
    },
    {
      text: 'Drawer',
      icon: <FolderIcon />,
      onClick: () => navigate('/sidebarnav/drawer'),
    },
    /*{
      text: 'Folder',
      icon: <NotesIcon />,
      onClick: () => navigate('/sidebarnav/folder'),
    },
    {
      text: 'PatientFolder',
      icon: <NotesIcon />,
      onClick: () => navigate('/sidebarnav/patientFolder'),
    },*/
  ];
  const settings = [
    {
      text: 'Account',
      onClick: () => {
        navigate('account');
        setAnchorElUser(null);
      },
    },
    {
      text: 'Logout',
      onClick: async () => {
        const { error } = await supabase.auth.signOut();
      },
    },
  ];

  useEffect(() => {
    async function getProfileAvatar() {
      const { data, error } = await supabase
        .from(tableName)
        .select(`avatar_url`)
        .eq('id', session.user.id)
        .single();

      if (data) {
        setAvatarUrl(data.avatar_url); // URL.createObjectURL(data.avatar_url)
      } else {
        console.log(error);
      }
    }
    getProfileAvatar();
  }, []); // add session as a dependency

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleCollapseClick = () => {
    setOpen(!open);
  };

  const drawerWidth = 140;
  const drawer = (
    <div>
      <Toolbar />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton onClick={item.onClick}>
              <ListItemIcon sx={{ color: '#2E82D6' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
        <Divider sx={{ p: 2 }} />
        <ListItemButton onClick={handleCollapseClick}>
          <ListItemIcon sx={{ color: '#2E82D6' }}>
            <Diversity3Icon />
          </ListItemIcon>
          <ListItemText primary="Dentists" />
          {open ? (
            <ExpandLessIcon sx={{ color: '#2E82D6' }} />
          ) : (
            <ExpandMoreIcon sx={{ color: '#2E82D6' }} />
          )}
        </ListItemButton>
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {nestedList.map((dentistmenu) => (
              <ListItem key={dentistmenu.text}>
                <ListItemButton sx={{ pl: 4 }} onClick={dentistmenu.onClick}>
                  <ListItemIcon sx={{ color: '#2E82D6' }}>
                    {dentistmenu.icon}
                  </ListItemIcon>
                  <ListItemText primary={dentistmenu.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Collapse>
      </List>
    </div>
  );
  const container =
    window !== undefined ? () => window().document.body : undefined;
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          //width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-aria-level="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Dental Care
          </Typography>
          {/*Add Menu to appbar 
          pass supabase auth.signout to menu signout items
          maybe pass a session
           sx={{ flexGrow: 0 }} for the Open settings Box component
          */}
          <Box>
            <Tooltip title="Open settings">
              <IconButton sx={{ p: 0 }} onClick={handleOpenUserMenu}>
                <DownloadUserUrl url={avatar_Url} />
              </IconButton>
            </Tooltip>
            <Menu
              sx={{ mt: '45px' }}
              id="menu-appbar"
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              {settings.map((setting) => (
                <MenuItem key={setting.text} onClick={setting.onClick}>
                  <Typography sx={{ textAlign: 'center' }}>
                    {setting.text}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onTransitionEnd={handleDrawerTransitionEnd}
          onClose={handleDrawerClose}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '&.MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
            },
          }}
          slotProps={{
            root: {
              keepMounted: true,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '&.MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Outlet />
    </Box>
  );
}
SidebarNav.propTypes = {
  window: PropTypes,
};

//  <Toolbar/>
//<Divider/>
