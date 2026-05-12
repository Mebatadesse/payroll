import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  CssBaseline,
  IconButton,
  useMediaQuery,
  useTheme,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CalculateIcon from '@mui/icons-material/Calculate';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptIcon from '@mui/icons-material/Receipt';
import HistoryIcon from '@mui/icons-material/History';


// Component imports
import Dashboard from './components/Dashboard';
import Payroll from './components/Payroll';
import EmployeeList from './components/EmployeeList';
import Reports from './components/Reports';
import PayrollHistory from './components/PayrollHistory';

const drawerWidth = 240;

type MenuItem = {
  id: string;
  text: string;
  icon: React.ReactNode;
  component: React.ReactNode;
};

const menuItems: MenuItem[] = [
  { id: 'dashboard', text: 'Dashboard', icon: <DashboardIcon />, component: <Dashboard /> },
  { id: 'payroll', text: 'Calculate Payroll', icon: <CalculateIcon />, component: <Payroll /> },
  { id: 'employees', text: 'Employee Payslips', icon: <PeopleIcon />, component: <EmployeeList /> },

  { id: 'history', text: 'Payroll History', icon: <HistoryIcon />, component: <PayrollHistory /> },
    { id: 'reports', text: 'Reports', icon: <ReceiptIcon />, component: <Reports /> },


    
];

export default function App() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem>(menuItems[1]); // Payroll as default

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Sidebar content (shared between desktop and mobile)
  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6" noWrap component="div" sx={{ color: '#ffffff', fontWeight: 500 }}>
          Payroll System
        </Typography>
      </Toolbar>
      <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.2)' }} />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.id} disablePadding>
            <ListItemButton
              selected={selectedItem.id === item.id}
              onClick={() => {
                setSelectedItem(item);
                if (isMobile) setMobileOpen(false); // close drawer on mobile after click
              }}
              sx={{
                color: '#e0e0e0',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.08)' },
                '&.Mui-selected': {
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  color: '#ffffff',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.22)' },
                  '& .MuiListItemIcon-root': { color: '#ffffff' },
                },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <Box sx={{ display: 'flex', backgroundColor: '#f4f6f8', height: '100vh', overflow: 'hidden' }}>
      <CssBaseline />


      {/* AppBar – smoke white */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          backgroundColor: '#ffffff',
          color: '#1a1a1a',
          boxShadow: '0px 1px 4px rgba(0,0,0,0.05)',
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' }, color: '#1a1a1a' }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 500 }}>
            {selectedItem.text}
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar Navigation */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        {/* Mobile drawer – temporary */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: '#0a1929', // blue-black
              color: '#ffffff',
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Desktop drawer – permanent */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: '#0a1929', // consistent blue-black
              color: '#ffffff',
              borderRight: 'none',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content – smoke white background */}
      <Box
  component="main"
  sx={{
    flexGrow: 1,
    p: 3,
    width: { sm: `calc(100% - ${drawerWidth}px)` },
    mt: ['48px', '64px'],
    backgroundColor: '#f4f6f8',
    height: '100%',
    overflowY: 'auto', // scroll within the content area only
  }}
>
        {selectedItem.component}
      </Box>
    </Box>
  );
}