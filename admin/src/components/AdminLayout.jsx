import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Box, Drawer, AppBar, Toolbar, List, Typography, Divider, 
  IconButton, ListItem, ListItemButton, ListItemIcon, ListItemText, Button, Avatar 
} from '@mui/material';
import { 
  Dashboard as DashboardIcon, 
  Category as CategoryIcon, 
  ShoppingBag as ProductIcon, 
  ShoppingCart as OrderIcon, 
  Logout as LogoutIcon,
  Menu as MenuIcon,
  People as PeopleIcon,
  BarChart as ReportsIcon,
  Settings as SettingsIcon,
  Storefront as StoreIcon
} from '@mui/icons-material';
import { logoutAdmin } from '../store/authSlice';

const drawerWidth = 280;

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    dispatch(logoutAdmin());
    navigate('/login');
  };

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Products', icon: <ProductIcon />, path: '/products' },
    { text: 'Categories', icon: <CategoryIcon />, path: '/categories' },
    { text: 'Customers', icon: <PeopleIcon />, path: '/customers' },
    { text: 'Orders', icon: <OrderIcon />, path: '/orders' },
    { text: 'Reports', icon: <ReportsIcon />, path: '/reports' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' }
  ];

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: '#0f172a' }}>
      {/* Title Header */}
      <Box sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ 
          bgcolor: 'rgba(99, 102, 241, 0.1)', 
          p: 1.5, 
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#818cf8'
        }}>
          <StoreIcon fontSize="medium" />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: -0.5, color: '#f8fafc', lineHeight: 1.2 }}>
            E-Commerce
          </Typography>
          <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, letterSpacing: 1 }}>
            ADMIN PANEL
          </Typography>
        </Box>
      </Box>
      
      {/* Navigation Links */}
      <List sx={{ px: 3, py: 2, display: 'flex', flexDirection: 'column', gap: 1, flexGrow: 1 }}>
        <Typography variant="overline" sx={{ color: '#475569', fontWeight: 800, mb: 1, ml: 1, letterSpacing: 1 }}>
          Main Menu
        </Typography>
        {menuItems.map((item) => {
          const active = location.pathname.startsWith(item.path);
          return (
            <ListItem key={item.text} disablePadding>
              <ListItemButton 
                onClick={() => {
                  navigate(item.path);
                  setMobileOpen(false);
                }}
                sx={{
                  borderRadius: '16px',
                  bgcolor: active ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                  color: active ? '#818cf8' : '#94a3b8',
                  py: 1.5,
                  mb: 0.5,
                  '&:hover': {
                    bgcolor: active ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                    color: active ? '#818cf8' : '#f8fafc',
                    transform: 'translateX(4px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                <ListItemIcon sx={{ 
                  color: 'inherit', 
                  minWidth: '40px',
                  transform: active ? 'scale(1.1)' : 'scale(1)',
                  transition: 'transform 0.3s'
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text} 
                  primaryTypographyProps={{ fontSize: '15px', fontWeight: active ? 700 : 500 }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* User Profile Footer */}
      <Box sx={{ p: 3, m: 3, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: '24px', display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: '#4f46e5', width: 40, height: 40, fontWeight: 800 }}>
          {user?.name?.charAt(0) || 'A'}
        </Avatar>
        <Box sx={{ overflow: 'hidden' }}>
          <Typography variant="body2" sx={{ fontWeight: 700, color: '#f8fafc', noWrap: true }}>
            {user?.name || 'Administrator'}
          </Typography>
          <Typography variant="caption" sx={{ color: '#64748b', noWrap: true }}>
            {user?.email || 'admin@smarthub.com'}
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f1f5f9' }}>
      {/* Floating Top Header App Bar */}
      <AppBar 
        position="fixed" 
        elevation={0}
        sx={{ 
          width: { md: `calc(100% - ${drawerWidth}px)` }, 
          ml: { md: `${drawerWidth}px` },
          bgcolor: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(12px)',
          color: '#0f172a',
          borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', height: '80px', px: { xs: 2, md: 4 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: 'none' }, bgcolor: '#f8fafc', borderRadius: '12px' }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h5" noWrap component="div" sx={{ fontWeight: 900, letterSpacing: -0.5 }}>
              {menuItems.find(item => location.pathname.startsWith(item.path))?.text || 'Dashboard'}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button 
              variant="contained" 
              color="error" 
              onClick={handleLogout}
              sx={{ 
                borderRadius: '12px', 
                textTransform: 'none', 
                fontWeight: 700,
                bgcolor: '#fff1f2',
                color: '#e11d48',
                boxShadow: 'none',
                px: 3,
                py: 1,
                '&:hover': {
                  bgcolor: '#ffe4e6',
                  boxShadow: 'none'
                }
              }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar Navigation */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        {/* Mobile temporary drawer */}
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
              border: 'none',
              bgcolor: 'transparent'
            },
          }}
        >
          {drawerContent}
        </Drawer>

        {/* Desktop permanent drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              border: 'none',
              bgcolor: 'transparent'
            },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Main Content Area */}
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          p: { xs: 3, md: 5 }, 
          width: { xs: '100%', md: `calc(100% - ${drawerWidth}px)` },
          mt: '80px', // Match the increased AppBar height
          overflowX: 'hidden'
        }}
      >
        <Box sx={{ maxWidth: '1600px', mx: 'auto' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
