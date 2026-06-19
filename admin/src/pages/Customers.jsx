import React, { useState, useEffect } from 'react';
import { 
  Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Button, Typography, TextField, Dialog, DialogTitle, DialogContent, DialogActions,
  IconButton, CircularProgress, MenuItem, Paper, Grid, Divider, Chip, Avatar
} from '@mui/material';
import { Visibility as ViewIcon, Search as SearchIcon } from '@mui/icons-material';
import api from '../services/api';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Detail Dialog state
  const [detailOpen, setDetailOpen] = useState(false);
  const [activeCustomer, setActiveCustomer] = useState(null);
  const [customerDetails, setCustomerDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const fetchCustomers = () => {
    setLoading(true);
    api.get(`/users?search=${encodeURIComponent(search)}`)
      .then(res => {
        setCustomers(res.data.data.items || res.data.data || []);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchCustomers();
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [search]);

  const handleOpenDetails = (customer) => {
    setActiveCustomer(customer);
    setDetailOpen(true);
    setDetailsLoading(true);
    
    api.get(`/users/${customer.id}`)
      .then(res => {
        setCustomerDetails(res.data.data);
      })
      .catch(err => console.error(err))
      .finally(() => setDetailsLoading(false));
  };

  const handleCloseDetails = () => {
    setDetailOpen(false);
    setCustomerDetails(null);
    setActiveCustomer(null);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a', letterSpacing: -0.5 }}>
            Customers
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
            View client profiles, order history, and user activity.
          </Typography>
        </Box>
      </Box>

      {/* Search Filter bar */}
      <Card sx={{ p: 2, display: 'flex', gap: 2, alignItems: 'center', borderRadius: '16px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.02)' }}>
        <SearchIcon sx={{ color: '#94a3b8' }} />
        <TextField 
          placeholder="Search customers by name or email ID..." 
          variant="standard"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{ disableUnderline: true }}
          sx={{ fontSize: '14px', '& input::placeholder': { fontWeight: 500 } }}
        />
      </Card>

      {loading ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 12, gap: 2 }}>
          <CircularProgress size={48} sx={{ color: '#6366f1' }} />
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>Loading client list...</Typography>
        </Box>
      ) : (
        <Card sx={{ borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)', overflow: 'hidden' }}>
          <TableContainer sx={{ width: '100%' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Customer</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Email ID</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Phone</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Location</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Orders</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Total Spent</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {customers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 8, color: '#94a3b8' }}>
                      No customers found matching search criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  customers.map((cust) => (
                    <TableRow key={cust.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                      <TableCell sx={{ py: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar sx={{ bgcolor: '#eef2ff', color: '#6366f1', fontWeight: 800, width: 36, height: 36, fontSize: '0.875rem' }}>
                            {cust.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                          </Avatar>
                          <Typography variant="body2" sx={{ fontWeight: 800, color: '#0f172a' }}>
                            {cust.name}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ color: '#475569', fontWeight: 500 }}>{cust.email}</TableCell>
                      <TableCell sx={{ color: '#475569', fontWeight: 500 }}>{cust.phone || '-'}</TableCell>
                      <TableCell sx={{ color: '#475569', fontWeight: 500 }}>
                        {cust.city ? `${cust.city}, ${cust.state}` : '-'}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>{cust.total_orders || 0}</TableCell>
                      <TableCell sx={{ fontWeight: 800, color: '#10b981' }}>
                        ₹{parseFloat(cust.total_spent || 0).toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={cust.status.toUpperCase()} 
                          size="small"
                          sx={{ 
                            bgcolor: cust.status === 'active' ? '#ecfdf5' : '#fef2f2', 
                            color: cust.status === 'active' ? '#047857' : '#b91c1c', 
                            fontSize: '10px', 
                            fontWeight: 800, 
                            borderRadius: '8px',
                            border: `1px solid ${cust.status === 'active' ? '#047857' : '#b91c1c'}20`
                          }} 
                        />
                      </TableCell>
                      <TableCell align="right">
                        <IconButton 
                          onClick={() => handleOpenDetails(cust)} 
                          size="small" 
                          sx={{ color: '#6366f1', bgcolor: '#eef2ff', '&:hover': { bgcolor: '#e0e7ff' }, borderRadius: '8px' }}
                        >
                          <ViewIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}

      {/* Customer details popup modal */}
      <Dialog 
        open={detailOpen} 
        onClose={handleCloseDetails} 
        maxWidth="md" 
        fullWidth
        PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, fontSize: '1.25rem', pb: 1 }}>
          Customer Activity & History
        </DialogTitle>
        <Divider sx={{ mx: 3 }} />
        <DialogContent sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
          {detailsLoading || !customerDetails ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}><CircularProgress /></Box>
          ) : (
            <Grid container spacing={3}>
              {/* Customer Info Card */}
              <Grid item xs={12} md={4}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: '16px', bgcolor: '#f8fafc', borderColor: '#e2e8f0' }}>
                  <Typography variant="subtitle2" sx={{ color: '#64748b', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: 0.5, mb: 2 }}>
                    Profile Details
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
                    <Avatar sx={{ bgcolor: '#6366f1', color: 'white', fontWeight: 800, width: 64, height: 64, fontSize: '1.5rem', mb: 1.5 }}>
                      {customerDetails.user.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 900, color: '#0f172a', textAlign: 'center' }}>
                      {customerDetails.user.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                      Joined {formatDate(customerDetails.user.created_at)}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 2, borderColor: '#e2e8f0' }} />

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>Email ID</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#334155' }}>{customerDetails.user.email}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>Phone Number</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#334155' }}>{customerDetails.user.phone || '-'}</Typography>
                    </Box>
                  </Box>
                  
                  <Divider sx={{ my: 2, borderColor: '#e2e8f0' }} />
                  
                  <Typography variant="subtitle2" sx={{ color: '#64748b', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: 0.5, mb: 1 }}>
                    Default Address
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#334155', fontWeight: 500, lineHeight: 1.6 }}>
                    {customerDetails.user.address ? (
                      <>
                        {customerDetails.user.address},<br />
                        {customerDetails.user.city}, {customerDetails.user.state} - {customerDetails.user.zip_code}
                      </>
                    ) : 'No address provided'}
                  </Typography>
                </Paper>
              </Grid>

              {/* Order history & Activity log */}
              <Grid item xs={12} md={8} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {/* Orders List */}
                <Box>
                  <Typography variant="subtitle2" sx={{ color: '#0f172a', fontWeight: 900, mb: 1.5 }}>
                    Recent Orders (Last 10)
                  </Typography>
                  {customerDetails.user.orders?.length === 0 ? (
                    <Typography variant="body2" sx={{ color: '#94a3b8', fontStyle: 'italic' }}>No orders placed yet.</Typography>
                  ) : (
                    <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: '16px', borderColor: '#e2e8f0', overflow: 'hidden' }}>
                      <Table size="small">
                        <TableHead sx={{ bgcolor: '#f8fafc' }}>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>Order ID</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>Date</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>Amount</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>Status</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {customerDetails.user.orders.map((order) => (
                            <TableRow key={order.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                              <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>#{order.order_number}</TableCell>
                              <TableCell sx={{ color: '#475569', fontWeight: 500 }}>{formatDate(order.created_at)}</TableCell>
                              <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>₹{parseFloat(order.total_amount).toFixed(2)}</TableCell>
                              <TableCell>
                                <Chip 
                                  label={order.status.toUpperCase()} 
                                  size="small"
                                  sx={{ 
                                    bgcolor: order.status === 'delivered' ? '#ecfdf5' : '#fffbeb', 
                                    color: order.status === 'delivered' ? '#047857' : '#b45309', 
                                    fontSize: '9px', 
                                    fontWeight: 800,
                                    height: '20px'
                                  }} 
                                />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </Box>

                {/* Activity logs */}
                <Box>
                  <Typography variant="subtitle2" sx={{ color: '#0f172a', fontWeight: 900, mb: 1.5 }}>
                    User Activity Log
                  </Typography>
                  {customerDetails.activityLogs?.length === 0 ? (
                    <Typography variant="body2" sx={{ color: '#94a3b8', fontStyle: 'italic' }}>No recent activities logged.</Typography>
                  ) : (
                    <Paper variant="outlined" sx={{ p: 2, borderRadius: '16px', borderColor: '#e2e8f0', maxHeight: '180px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      {customerDetails.activityLogs.map((log) => (
                        <Box key={log.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ fontSize: '13px', color: '#334155', fontWeight: 500 }}>
                            {log.action}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>
                            {formatDate(log.created_at)}
                          </Typography>
                        </Box>
                      ))}
                    </Paper>
                  )}
                </Box>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={handleCloseDetails} variant="contained" sx={{ bgcolor: '#4f46e5', '&:hover': { bgcolor: '#4338ca' }, borderRadius: '12px', px: 4, fontWeight: 700, textTransform: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
