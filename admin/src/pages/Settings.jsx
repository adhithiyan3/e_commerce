import React, { useState, useEffect } from 'react';
import { 
  Box, Card, Typography, Grid, TextField, Button, Switch, FormControlLabel, 
  Divider, CircularProgress, Alert, Snackbar, MenuItem
} from '@mui/material';
import api from '../services/api';
import { useSelector } from 'react-redux';
import { 
  Save as SaveIcon, 
  Lock as LockIcon, 
  Person as PersonIcon, 
  Store as StoreIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  CurrencyExchange as CurrencyIcon,
  SettingsSuggest as SettingsIcon
} from '@mui/icons-material';

export default function Settings() {
  const adminUser = useSelector((state) => state.auth.user);
  const [loading, setLoading] = useState(true);
  
  // Store Settings state
  const [storeForm, setStoreForm] = useState({
    storeName: '',
    contactEmail: '',
    contactPhone: '',
    address: '',
    currency: 'INR',
    maintenanceMode: false
  });

  // Admin Account state
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip_code: ''
  });

  // Password change state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Notifications state
  const [alert, setAlert] = useState({ show: false, severity: 'success', message: '' });

  const showAlert = (message, severity = 'success') => {
    setAlert({ show: true, severity, message });
  };

  const handleCloseAlert = () => {
    setAlert({ ...alert, show: false });
  };

  const fetchSettings = () => {
    setLoading(true);
    api.get('/settings')
      .then(res => {
        if (res.data.data.settings) {
          setStoreForm(res.data.data.settings);
        }
        if (adminUser) {
          setProfileForm({
            name: adminUser.name || '',
            email: adminUser.email || '',
            phone: adminUser.phone || '',
            address: adminUser.address || '',
            city: adminUser.city || '',
            state: adminUser.state || '',
            zip_code: adminUser.zip_code || ''
          });
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchSettings();
  }, [adminUser]);

  const handleStoreSubmit = (e) => {
    e.preventDefault();
    api.post('/settings', storeForm)
      .then(res => {
        setStoreForm(res.data.data.settings);
        showAlert('Store settings saved successfully!');
      })
      .catch(err => showAlert(err.response?.data?.message || 'Failed to save store settings', 'error'));
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    api.put('/users/profile', profileForm)
      .then(res => {
        showAlert('Admin profile details updated! Refresh to see dashboard name changes.');
      })
      .catch(err => showAlert(err.response?.data?.message || 'Failed to update profile', 'error'));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showAlert('New passwords do not match!', 'error');
      return;
    }
    
    api.put('/users/change-password', {
      currentPassword: passwordForm.currentPassword,
      newPassword: passwordForm.newPassword
    })
      .then(() => {
        showAlert('Password changed successfully!');
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      })
      .catch(err => showAlert(err.response?.data?.message || 'Failed to change password', 'error'));
  };

  // Styled input configurations
  const textFieldProps = {
    variant: "outlined",
    fullWidth: true,
    InputProps: {
      sx: { 
        borderRadius: '16px',
        bgcolor: '#f8fafc',
        border: '1px solid #e2e8f0',
        transition: 'all 0.2s',
        '&:hover': {
          bgcolor: '#fff',
          borderColor: '#cbd5e1'
        },
        '&.Mui-focused': {
          bgcolor: '#fff',
          borderColor: '#6366f1',
          boxShadow: '0 0 0 4px rgba(99, 102, 241, 0.1)'
        },
        '& fieldset': { border: 'none' }
      }
    },
    InputLabelProps: {
      sx: {
        fontWeight: 600,
        color: '#64748b',
        '&.Mui-focused': { color: '#6366f1' }
      }
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a', letterSpacing: -0.5 }}>
          System Settings
        </Typography>
        <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
          Configure global store profiles, admin metadata, and account credentials.
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 12, gap: 2 }}>
          <CircularProgress size={48} sx={{ color: '#6366f1' }} />
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>Loading parameters...</Typography>
        </Box>
      ) : (
        <Grid container spacing={4}>
          {/* Store configurations */}
          <Grid item xs={12} lg={7}>
            <Card sx={{ 
              p: { xs: 3, md: 4 }, 
              borderRadius: '28px', 
              border: '1px solid #f1f5f9', 
              boxShadow: '0 8px 30px -4px rgba(0,0,0,0.04)',
              display: 'flex', 
              flexDirection: 'column', 
              gap: 3,
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Top Accent line */}
              <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'linear-gradient(90deg, #6366f1, #4f46e5)' }} />

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1.5, bg: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)', color: '#6366f1', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <StoreIcon sx={{ fontSize: '24px' }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>Store profile configurations</Typography>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 500 }}>Global metadata settings for storefront display.</Typography>
                </Box>
              </Box>

              <Divider sx={{ borderColor: '#f1f5f9' }} />

              <form onSubmit={handleStoreSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <TextField
                  label="Store Name"
                  value={storeForm.storeName}
                  onChange={(e) => setStoreForm({ ...storeForm, storeName: e.target.value })}
                  required
                  {...textFieldProps}
                  placeholder="e.g. E-Commerce Hub"
                  InputProps={{
                    ...textFieldProps.InputProps,
                    startAdornment: <SettingsIcon sx={{ color: '#94a3b8', mr: 1.5 }} />
                  }}
                />

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Contact Email"
                      value={storeForm.contactEmail}
                      onChange={(e) => setStoreForm({ ...storeForm, contactEmail: e.target.value })}
                      required
                      {...textFieldProps}
                      placeholder="support@store.com"
                      InputProps={{
                        ...textFieldProps.InputProps,
                        startAdornment: <EmailIcon sx={{ color: '#94a3b8', mr: 1.5 }} />
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Support Phone"
                      value={storeForm.contactPhone}
                      onChange={(e) => setStoreForm({ ...storeForm, contactPhone: e.target.value })}
                      {...textFieldProps}
                      placeholder="+91 99999 99999"
                      InputProps={{
                        ...textFieldProps.InputProps,
                        startAdornment: <PhoneIcon sx={{ color: '#94a3b8', mr: 1.5 }} />
                      }}
                    />
                  </Grid>
                </Grid>

                <TextField
                  label="Store Address"
                  multiline
                  rows={3}
                  value={storeForm.address}
                  onChange={(e) => setStoreForm({ ...storeForm, address: e.target.value })}
                  {...textFieldProps}
                  placeholder="Street address, City, ZIP code"
                  InputProps={{
                    ...textFieldProps.InputProps,
                    startAdornment: <LocationIcon sx={{ color: '#94a3b8', mr: 1.5, mt: -4 }} />
                  }}
                />

                <TextField
                  label="Primary Currency"
                  select
                  value={storeForm.currency}
                  onChange={(e) => setStoreForm({ ...storeForm, currency: e.target.value })}
                  {...textFieldProps}
                  InputProps={{
                    ...textFieldProps.InputProps,
                    startAdornment: <CurrencyIcon sx={{ color: '#94a3b8', mr: 1.5 }} />
                  }}
                >
                  <MenuItem value="INR">Indian Rupee (₹)</MenuItem>
                  <MenuItem value="USD">US Dollar ($)</MenuItem>
                  <MenuItem value="EUR">Euro (€)</MenuItem>
                </TextField>

                <Box sx={{ 
                  p: 2.5, 
                  bgcolor: storeForm.maintenanceMode ? '#fef2f2' : '#f8fafc', 
                  borderRadius: '20px', 
                  border: '1px solid',
                  borderColor: storeForm.maintenanceMode ? '#fca5a5' : '#e2e8f0',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <Box>
                    <Typography sx={{ fontWeight: 800, color: storeForm.maintenanceMode ? '#b91c1c' : '#0f172a', fontSize: '0.95rem' }}>
                      Enable Maintenance Mode
                    </Typography>
                    <Typography variant="caption" sx={{ color: storeForm.maintenanceMode ? '#ef4444' : '#64748b', fontWeight: 500 }}>
                      Turns off consumer app catalog storefront access.
                    </Typography>
                  </Box>
                  <Switch
                    checked={storeForm.maintenanceMode}
                    onChange={(e) => setStoreForm({ ...storeForm, maintenanceMode: e.target.checked })}
                    sx={{ 
                      '& .MuiSwitch-switchBase.Mui-checked': { color: '#ef4444' },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#ef4444' }
                    }}
                  />
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                  <Button 
                    type="submit" 
                    variant="contained" 
                    startIcon={<SaveIcon />} 
                    sx={{ 
                      bgcolor: '#4f46e5', 
                      '&:hover': { bgcolor: '#4338ca', transform: 'translateY(-1px)', boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)' }, 
                      textTransform: 'none', 
                      borderRadius: '14px', 
                      px: 4, py: 1.5, 
                      fontWeight: 700,
                      transition: 'all 0.2s'
                    }}
                  >
                    Save settings
                  </Button>
                </Box>
              </form>
            </Card>
          </Grid>

          {/* Admin Account details & password change */}
          <Grid item xs={12} lg={5} sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {/* Account settings */}
            <Card sx={{ 
              p: { xs: 3, md: 4 }, 
              borderRadius: '28px', 
              border: '1px solid #f1f5f9', 
              boxShadow: '0 8px 30px -4px rgba(0,0,0,0.04)',
              display: 'flex', 
              flexDirection: 'column', 
              gap: 3,
              position: 'relative',
              overflow: 'hidden'
            }}>
              <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'linear-gradient(90deg, #10b981, #059669)' }} />

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1.5, bg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)', color: '#10b981', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <PersonIcon sx={{ fontSize: '24px' }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>Admin metadata</Typography>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 500 }}>Update your admin credentials profile.</Typography>
                </Box>
              </Box>

              <Divider sx={{ borderColor: '#f1f5f9' }} />

              <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <TextField
                  label="Full Name"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  required
                  {...textFieldProps}
                  placeholder="Admin User Name"
                />
                <TextField
                  label="Email Address"
                  disabled
                  value={profileForm.email}
                  helperText="Unique primary email identifier (read-only)"
                  {...textFieldProps}
                  InputProps={{
                    ...textFieldProps.InputProps,
                    sx: {
                      ...textFieldProps.InputProps.sx,
                      bgcolor: '#f1f5f9',
                      '&:hover': { bgcolor: '#f1f5f9' }
                    }
                  }}
                />
                <TextField
                  label="Phone Number"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  {...textFieldProps}
                  placeholder="+91 xxxxx xxxxx"
                />
                <Button 
                  type="submit" 
                  variant="outlined" 
                  sx={{ 
                    borderColor: '#10b981', 
                    color: '#10b981', 
                    '&:hover': { bgcolor: '#f0fdf4', borderColor: '#059669', transform: 'translateY(-1px)' }, 
                    textTransform: 'none', 
                    borderRadius: '14px', 
                    py: 1.5, 
                    fontWeight: 700,
                    transition: 'all 0.2s'
                  }}
                >
                  Update details
                </Button>
              </form>
            </Card>

            {/* Change password */}
            <Card sx={{ 
              p: { xs: 3, md: 4 }, 
              borderRadius: '28px', 
              border: '1px solid #fef2f2', 
              boxShadow: '0 8px 30px -4px rgba(0,0,0,0.04)',
              display: 'flex', 
              flexDirection: 'column', 
              gap: 3,
              position: 'relative',
              overflow: 'hidden'
            }}>
              <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'linear-gradient(90deg, #ef4444, #dc2626)' }} />

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ p: 1.5, bg: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)', color: '#ef4444', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <LockIcon sx={{ fontSize: '24px' }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>Security options</Typography>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 500 }}>Keep account keys updated.</Typography>
                </Box>
              </Box>

              <Divider sx={{ borderColor: '#fef2f2' }} />

              <form onSubmit={handlePasswordSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <TextField
                  label="Current Password"
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  required
                  {...textFieldProps}
                />
                <TextField
                  label="New Password"
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  required
                  {...textFieldProps}
                />
                <TextField
                  label="Confirm New Password"
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  required
                  {...textFieldProps}
                />
                <Button 
                  type="submit" 
                  variant="contained" 
                  color="error" 
                  sx={{ 
                    textTransform: 'none', 
                    borderRadius: '14px', 
                    py: 1.5, 
                    fontWeight: 700, 
                    boxShadow: 'none',
                    bgcolor: '#ef4444',
                    '&:hover': { bgcolor: '#dc2626', transform: 'translateY(-1px)', boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)' },
                    transition: 'all 0.2s'
                  }}
                >
                  Update password
                </Button>
              </form>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Snackbar Alert */}
      <Snackbar open={alert.show} autoHideDuration={4000} onClose={handleCloseAlert} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={handleCloseAlert} severity={alert.severity} sx={{ width: '100%', borderRadius: '16px', fontWeight: 600, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          {alert.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
