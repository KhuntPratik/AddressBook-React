import React, { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  IconButton,
  Button,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Api as ApiIcon,
  Logout as LogoutIcon,
  Login as LoginIcon,
  ChevronLeft as ChevronLeftIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;
const collapsedDrawerWidth = 64;

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const isLoggedIn = localStorage.getItem("user");

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleLogin = () => {
    navigate("/");
  };

  const menuItems = [
    {
      text: "Dashboard",
      icon: <DashboardIcon />,
      onClick: () => navigate("/dashboard"),
      show: true,
    },
    {
      text: "Contact List",
      icon: <PeopleIcon />,
      onClick: () => navigate("/all-contacts"),
      show: isLoggedIn,
    },
    {
      text: "Mock API",
      icon: <ApiIcon />,
      onClick: () => navigate("/mockApi"),
      show: isLoggedIn,
    },
    {
      text: "Student API",
      icon: <ApiIcon />,
      onClick: () => navigate("/student-mock"),
      show: isLoggedIn,
    },
  ];

  const drawer = (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100%',
      background: 'linear-gradient(135deg, #673ab7, #512da8)',
      color: 'white',
    }}>
      {/* Header */}
      <Box sx={{ 
        p: 2, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: collapsed ? 'center' : 'space-between',
        minHeight: '64px',
      }}>
        {!collapsed && (
          <Typography 
            variant="h6" 
            sx={{ 
              fontWeight: 600,
              cursor: 'pointer',
              color: 'white',
            }}
            onClick={() => navigate("/dashboard")}
          >
            Admin Panel
          </Typography>
        )}
        {!isMobile && (
          <IconButton 
            onClick={() => setCollapsed(!collapsed)}
            sx={{ color: 'white' }}
          >
            <ChevronLeftIcon 
              sx={{ 
                transform: collapsed ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s',
              }} 
            />
          </IconButton>
        )}
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* Navigation Items */}
      <List sx={{ flex: 1, p: 1 }}>
        {menuItems.map((item) => 
          item.show && (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={item.onClick}
                sx={{
                  borderRadius: 2,
                  py: 1.5,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                <ListItemIcon sx={{ 
                  minWidth: collapsed ? 'auto' : 56,
                  color: 'white',
                }}>
                  {item.icon}
                </ListItemIcon>
                {!collapsed && (
                  <ListItemText 
                    primary={item.text} 
                    primaryTypographyProps={{
                      fontSize: '0.9rem',
                      fontWeight: 500,
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          )
        )}
      </List>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* Auth Section */}
      <Box sx={{ p: 2 }}>
        {!isLoggedIn ? (
          <Button
            fullWidth
            variant="contained"
            startIcon={!collapsed && <LoginIcon />}
            onClick={handleLogin}
            sx={{
              background: 'linear-gradient(135deg, #2196f3, #1976d2)',
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 2,
              py: 1.5,
              justifyContent: collapsed ? 'center' : 'flex-start',
              minWidth: 'auto',
            }}
          >
            {collapsed ? <LoginIcon /> : "Login"}
          </Button>
        ) : (
          <Button
            fullWidth
            variant="contained"
            startIcon={!collapsed && <LogoutIcon />}
            onClick={handleLogout}
            sx={{
              background: 'linear-gradient(135deg, #f44336, #d32f2f)',
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 2,
              py: 1.5,
              justifyContent: collapsed ? 'center' : 'flex-start',
              minWidth: 'auto',
            }}
          >
            {collapsed ? <LogoutIcon /> : "Logout"}
          </Button>
        )}
      </Box>
    </Box>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      {isMobile && (
        <Box
          sx={{
            width: '100%',
            background: 'linear-gradient(135deg, #673ab7, #512da8)',
            color: 'white',
            py: 1,
            px: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Admin Panel
          </Typography>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>
        </Box>
      )}

      {/* Sidebar Drawer */}
      <Box
        component="nav"
        sx={{
          width: { md: collapsed ? collapsedDrawerWidth : drawerWidth },
          flexShrink: { md: 0 },
        }}
      >
        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              background: 'linear-gradient(135deg, #673ab7, #512da8)',
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Desktop Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: collapsed ? collapsedDrawerWidth : drawerWidth,
              background: 'linear-gradient(135deg, #673ab7, #512da8)',
              transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
              overflowX: 'hidden',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
    </>
  );
}