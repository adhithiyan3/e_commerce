import React, { useState, useEffect } from 'react';
import { 
  Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Button, Typography, Dialog, DialogTitle, DialogContent, DialogActions,
  IconButton, CircularProgress, MenuItem, TextField, Chip, Divider
} from '@mui/material';
import { Visibility as ViewIcon } from '@mui/icons-material';
import api from '../services/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [open, setOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);
  
  // Status edit values
  const [status, setStatus] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');

  const fetchOrders = () => {
    setLoading(true);
    api.get('/orders')
      .then(res => setOrders(res.data.data.items || res.data.data || []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleOpen = (order) => {
    setActiveOrder(order);
    setStatus(order.status);
    setPaymentStatus(order.payment_status);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleUpdate = (e) => {
    e.preventDefault();
    api.put(`/orders/${activeOrder.id}/status`, { status, payment_status: paymentStatus })
      .then(() => {
        fetchOrders();
        handleClose();
      })
      .catch(err => alert(err.response?.data?.message || 'Update failed'));
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a', letterSpacing: -0.5 }}>
            Order Management
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
            View and update customer order statuses.
          </Typography>
        </Box>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 12, gap: 2 }}>
          <CircularProgress size={48} sx={{ color: '#6366f1' }} />
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>Loading orders...</Typography>
        </Box>
      ) : (
        <Card sx={{ borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)', overflow: 'hidden' }}>
          <TableContainer sx={{ width: '100%' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Order ID</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Customer</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Total</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Payment</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 8, color: '#94a3b8' }}>
                      No orders found.
                    </TableCell>
                  </TableRow>
                ) : orders.map((order) => (
                  <TableRow key={order.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>#{order.order_number}</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#475569' }}>{order.user?.name || 'Guest'}</TableCell>
                    <TableCell sx={{ color: '#64748b', fontSize: '0.875rem' }}>{formatDate(order.created_at)}</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#10b981' }}>₹{parseFloat(order.total_amount).toFixed(2)}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, alignItems: 'flex-start' }}>
                        <Typography sx={{ fontSize: '10px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                          {order.payment_method}
                        </Typography>
                        <Chip 
                          label={order.payment_status.toUpperCase()} 
                          size="small"
                          sx={{ 
                            bgcolor: order.payment_status === 'paid' ? '#ecfdf5' : '#fffbeb', 
                            color: order.payment_status === 'paid' ? '#047857' : '#b45309', 
                            fontSize: '9px', 
                            fontWeight: 800, 
                            height: '20px',
                            borderRadius: '6px'
                          }} 
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={order.status.toUpperCase().replace('_', ' ')} 
                        size="small"
                        sx={{ 
                          bgcolor: 
                            order.status === 'delivered' ? '#ecfdf5' : 
                            order.status === 'cancelled' ? '#fef2f2' : 
                            '#eff6ff',
                          color: 
                            order.status === 'delivered' ? '#047857' : 
                            order.status === 'cancelled' ? '#b91c1c' : 
                            '#1d4ed8',
                          fontSize: '10px', 
                          fontWeight: 800, 
                          borderRadius: '8px',
                          border: '1px solid',
                          borderColor: 
                            order.status === 'delivered' ? '#04785720' : 
                            order.status === 'cancelled' ? '#b91c1c20' : 
                            '#1d4ed820'
                        }} 
                      />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton 
                        onClick={() => handleOpen(order)} 
                        size="small" 
                        sx={{ color: '#6366f1', bgcolor: '#eef2ff', '&:hover': { bgcolor: '#e0e7ff' }, borderRadius: '8px' }}
                      >
                        <ViewIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}

      {/* View & Update Order Dialog */}
      <Dialog 
        open={open} 
        onClose={handleClose} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, fontSize: '1.25rem', pb: 1 }}>
          Manage Order #{activeOrder?.order_number}
        </DialogTitle>
        <Divider sx={{ mx: 3 }} />
        <form onSubmit={handleUpdate}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 3 }}>
            <Box sx={{ p: 2, bgcolor: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#64748b', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: 0.5, mb: 1 }}>
                Shipping Address
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#0f172a' }}>
                {activeOrder?.shipping_address}
              </Typography>
              <Typography variant="body2" sx={{ color: '#475569' }}>
                {activeOrder?.shipping_city}, {activeOrder?.shipping_state} - {activeOrder?.shipping_zip}
              </Typography>
            </Box>

            <Box sx={{ p: 2, bgcolor: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#64748b', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: 0.5, mb: 2 }}>
                Items Details
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {activeOrder?.items?.map((item, idx) => (
                  <Box key={item.id}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#0f172a' }}>
                        {item.product_name} <span style={{ color: '#64748b' }}>x {item.quantity}</span>
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 800, color: '#10b981' }}>
                        ₹{parseFloat(item.subtotal).toFixed(2)}
                      </Typography>
                    </Box>
                    {idx < activeOrder.items.length - 1 && <Divider sx={{ my: 1.5, borderColor: '#f1f5f9' }} />}
                  </Box>
                ))}
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, pt: 2, borderTop: '2px dashed #e2e8f0' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0f172a' }}>Total Amount</Typography>
                <Typography variant="h6" sx={{ fontWeight: 900, color: '#4f46e5' }}>
                  ₹{parseFloat(activeOrder?.total_amount || 0).toFixed(2)}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <TextField 
                label="Order Status" 
                select 
                fullWidth 
                value={status} 
                onChange={(e) => setStatus(e.target.value)}
                InputProps={{ sx: { borderRadius: '12px' } }}
                sx={{ flex: '1 1 200px' }}
              >
                <MenuItem value="pending">Order Placed</MenuItem>
                <MenuItem value="processing">Processing</MenuItem>
                <MenuItem value="shipped">Shipped</MenuItem>
                <MenuItem value="out_for_delivery">Out For Delivery</MenuItem>
                <MenuItem value="delivered">Delivered</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
              </TextField>

              <TextField 
                label="Payment Status" 
                select 
                fullWidth 
                value={paymentStatus} 
                onChange={(e) => setPaymentStatus(e.target.value)}
                InputProps={{ sx: { borderRadius: '12px' } }}
                sx={{ flex: '1 1 200px' }}
              >
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="paid">Paid</MenuItem>
                <MenuItem value="refunded">Refunded</MenuItem>
              </TextField>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 1 }}>
            <Button onClick={handleClose} sx={{ color: '#64748b', fontWeight: 700, borderRadius: '12px', px: 3 }}>
              Close
            </Button>
            <Button type="submit" variant="contained" sx={{ bgcolor: '#4f46e5', '&:hover': { bgcolor: '#4338ca' }, borderRadius: '12px', px: 4, fontWeight: 700, textTransform: 'none' }}>
              Update Order
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
