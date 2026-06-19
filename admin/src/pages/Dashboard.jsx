import React, { useState, useEffect } from 'react';
import { 
  Box, Grid, Card, Typography, CircularProgress, Button, Table, TableBody, 
  TableCell, TableContainer, TableHead, TableRow, Paper, Alert, Divider, 
  List, ListItem, ListItemText, ListItemIcon, Chip
} from '@mui/material';
import { 
  AttachMoney as SalesIcon, 
  ShoppingCart as OrderIcon, 
  Inventory as ProductIcon, 
  People as CustomerIcon,
  Warning as WarningIcon,
  Refresh as RefreshIcon,
  Category as CategoryIcon,
  TrendingUp as TrendingUpIcon,
  NotificationsActive as NotificationIcon,
  HourglassEmpty as PendingIcon
} from '@mui/icons-material';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import api from '../services/api';

// Register ChartJS plugins
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [revenueChart, setRevenueChart] = useState([]);
  const [topCategories, setTopCategories] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [alerts, setAlerts] = useState({ lowStock: [], outOfStock: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, revRes, catRes, ordRes, alertRes] = await Promise.all([
        api.get('/dashboard/stats'),
        api.get('/dashboard/revenue-chart'),
        api.get('/dashboard/top-categories'),
        api.get('/dashboard/recent-orders'),
        api.get('/dashboard/inventory-alerts')
      ]);

      setStats(statsRes.data.data);
      setRevenueChart(revRes.data.data.chart || []);
      setTopCategories(catRes.data.data.categories || []);
      setRecentOrders(ordRes.data.data.orders || []);
      setAlerts(alertRes.data.data || { lowStock: [], outOfStock: [] });
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to fetch real-time dashboard analytics. Please check server connections and retry.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return { bg: '#d1fae5', color: '#047857' };
      case 'shipped': return { bg: '#dbeafe', color: '#1d4ed8' };
      case 'processing': return { bg: '#fef3c7', color: '#b45309' };
      case 'pending': return { bg: '#ffedd5', color: '#c2410c' };
      case 'cancelled': return { bg: '#fee2e2', color: '#b91c1c' };
      default: return { bg: '#f1f5f9', color: '#475569' };
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 18, gap: 2 }}>
        <CircularProgress size={48} sx={{ color: '#6366f1' }} />
        <Typography variant="body1" sx={{ color: '#64748b', fontWeight: 600 }}>
          Loading your dashboard...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
        <Alert severity="error" sx={{ width: '100%', maxWidth: 600, borderRadius: '24px', p: 3 }}>
          {error}
        </Alert>
        <Button 
          variant="contained" 
          startIcon={<RefreshIcon />} 
          onClick={fetchDashboardData}
          sx={{ bgcolor: '#4f46e5', '&:hover': { bgcolor: '#4338ca' }, textTransform: 'none', borderRadius: '16px', px: 4, py: 1.5, fontWeight: 800 }}
        >
          Retry Connection
        </Button>
      </Box>
    );
  }

  // Sales trend chart configuration
  const salesChartData = {
    labels: revenueChart.map(item => item.label) || [],
    datasets: [
      {
        fill: true,
        label: 'Monthly Revenue (₹)',
        data: revenueChart.map(item => parseFloat(item.revenue || 0)) || [],
        borderColor: '#6366f1',
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
          gradient.addColorStop(0, 'rgba(99, 102, 241, 0.4)');
          gradient.addColorStop(1, 'rgba(99, 102, 241, 0.01)');
          return gradient;
        },
        tension: 0.4,
        borderWidth: 3,
        pointBackgroundColor: '#ffffff',
        pointBorderColor: '#6366f1',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  // Category sales chart configuration
  const filteredCategories = topCategories.filter(c => parseFloat(c.total_revenue || 0) > 0);
  const categoryChartData = {
    labels: filteredCategories.map(item => item.name) || [],
    datasets: [
      {
        label: 'Category Revenue (₹)',
        data: filteredCategories.map(item => parseFloat(item.total_revenue || 0)) || [],
        backgroundColor: '#10b981',
        hoverBackgroundColor: '#059669',
        borderRadius: 8,
        borderSkipped: false
      }
    ]
  };

  const cards = [
    { 
      title: 'Total Sales', 
      value: `₹${parseFloat(stats?.totalRevenue || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 
      icon: <SalesIcon sx={{ fontSize: 32, color: 'white' }} />, 
      gradient: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
      shadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4)'
    },
    { 
      title: 'Total Orders', 
      value: stats?.totalOrders || 0, 
      icon: <OrderIcon sx={{ fontSize: 32, color: 'white' }} />, 
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      shadow: '0 10px 25px -5px rgba(245, 158, 11, 0.4)'
    },
    { 
      title: 'Pending Orders', 
      value: stats?.pendingOrders || 0, 
      icon: <PendingIcon sx={{ fontSize: 32, color: 'white' }} />, 
      gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      shadow: '0 10px 25px -5px rgba(239, 68, 68, 0.4)'
    },
    { 
      title: 'Products Listed', 
      value: stats?.totalProducts || 0, 
      icon: <ProductIcon sx={{ fontSize: 32, color: 'white' }} />, 
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      shadow: '0 10px 25px -5px rgba(16, 185, 129, 0.4)'
    },
    { 
      title: 'Total Customers', 
      value: stats?.totalCustomers || 0, 
      icon: <CustomerIcon sx={{ fontSize: 32, color: 'white' }} />, 
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      shadow: '0 10px 25px -5px rgba(139, 92, 246, 0.4)'
    }
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {/* Top Header Row */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a', letterSpacing: -0.5 }}>
            Overview
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
            Here's what's happening with your store today.
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<RefreshIcon />} 
          onClick={fetchDashboardData}
          sx={{ 
            borderRadius: '16px', 
            textTransform: 'none', 
            bgcolor: 'white',
            color: '#0f172a',
            fontWeight: 800,
            px: 3,
            py: 1.5,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
            '&:hover': { bgcolor: '#f8fafc', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }
          }}
        >
          Refresh Data
        </Button>
      </Box>

      {/* KPI Counters Row */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, width: '100%' }}>
        {cards.map((card, idx) => (
          <Card key={idx} sx={{ 
            p: 3, 
            background: card.gradient,
            borderRadius: '24px', 
            border: 'none', 
            boxShadow: card.shadow,
            flex: '1 1 200px',
            minWidth: '220px',
            position: 'relative',
            overflow: 'hidden',
            color: 'white'
          }}>
            <Box sx={{ position: 'absolute', top: -10, right: -10, opacity: 0.1, transform: 'scale(2.5)' }}>
              {card.icon}
            </Box>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, opacity: 0.9 }}>
                {card.title}
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 900, mt: 1, letterSpacing: -0.5 }}>
                {card.value}
              </Typography>
            </Box>
          </Card>
        ))}
      </Box>

      {/* Main Dashboard Cards Flex Grid */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, width: '100%' }}>
        {/* Sales Trend Line Chart */}
        <Card sx={{ p: 4, borderRadius: '24px', border: '1px solid #f1f5f9', flex: '1 1 500px', minWidth: '300px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
            <Box sx={{ p: 1, bgcolor: '#eef2ff', borderRadius: '12px' }}>
              <TrendingUpIcon sx={{ color: '#4f46e5' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
              Revenue Trends
            </Typography>
          </Box>
          <Box sx={{ height: 350, position: 'relative', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexGrow: 1 }}>
            {revenueChart.length === 0 ? (
              <Typography variant="body2" sx={{ color: '#94a3b8' }}>No monthly sales records to display.</Typography>
            ) : (
              <Line 
                data={salesChartData} 
                options={{ 
                  responsive: true, 
                  maintainAspectRatio: false, 
                  plugins: { legend: { display: false } },
                  scales: {
                    x: { grid: { display: false } },
                    y: {
                      border: { display: false },
                      grid: { color: '#f1f5f9' },
                      ticks: { callback: (val) => '₹' + val, font: { family: 'inherit' } }
                    }
                  }
                }} 
              />
            )}
          </Box>
        </Card>

        {/* Category Sales Bar Chart */}
        <Card sx={{ p: 4, borderRadius: '24px', border: '1px solid #f1f5f9', flex: '1 1 400px', minWidth: '300px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
            <Box sx={{ p: 1, bgcolor: '#ecfdf5', borderRadius: '12px' }}>
              <CategoryIcon sx={{ color: '#10b981' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
              Sales by Category
            </Typography>
          </Box>
          <Box sx={{ height: 350, position: 'relative', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexGrow: 1 }}>
            {filteredCategories.length === 0 ? (
              <Typography variant="body2" sx={{ color: '#94a3b8' }}>No category transactions recorded.</Typography>
            ) : (
              <Bar 
                data={categoryChartData} 
                options={{ 
                  responsive: true, 
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    x: { grid: { display: false } },
                    y: {
                      border: { display: false },
                      grid: { color: '#f1f5f9' },
                      ticks: { callback: (val) => '₹' + val }
                    }
                  }
                }} 
              />
            )}
          </Box>
        </Card>

        {/* Recent Orders Table */}
        <Card sx={{ p: 0, borderRadius: '24px', border: '1px solid #f1f5f9', flex: '1 1 500px', minWidth: '300px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)' }}>
          <Box sx={{ p: 4, pb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
              Recent Orders
            </Typography>
          </Box>
          {recentOrders.length === 0 ? (
            <Box sx={{ py: 6, display: 'flex', justifyContent: 'center', alignItems: 'center', flexGrow: 1 }}>
              <Typography variant="body2" sx={{ color: '#94a3b8' }}>No customer orders placed yet.</Typography>
            </Box>
          ) : (
            <TableContainer sx={{ width: '100%', flexGrow: 1 }}>
              <Table>
                <TableHead sx={{ bgcolor: '#f8fafc' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Order #</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Customer</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Amount</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentOrders.slice(0, 6).map((order) => {
                    const color = getStatusColor(order.status);
                    return (
                      <TableRow key={order.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell sx={{ fontWeight: 800, color: '#0f172a', py: 2 }}>{order.order_number}</TableCell>
                        <TableCell sx={{ fontWeight: 500, color: '#475569', py: 2 }}>{order.user?.name || 'Guest'}</TableCell>
                        <TableCell sx={{ fontWeight: 800, color: '#0f172a', py: 2 }}>
                          ₹{parseFloat(order.total_amount).toFixed(2)}
                        </TableCell>
                        <TableCell sx={{ py: 2 }}>
                          <Chip 
                            label={order.status.toUpperCase()} 
                            size="small"
                            sx={{ 
                              bgcolor: color.bg, 
                              color: color.color, 
                              fontSize: '10px', 
                              fontWeight: 800, 
                              borderRadius: '8px',
                              px: 1,
                              border: `1px solid ${color.color}20`
                            }} 
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Card>

        {/* Inventory Diagnostics */}
        <Card sx={{ p: 4, borderRadius: '24px', border: '1px solid #f1f5f9', flex: '1 1 400px', minWidth: '300px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
            <Box sx={{ p: 1, bgcolor: '#fef2f2', borderRadius: '12px' }}>
              <NotificationIcon sx={{ color: '#ef4444' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
              Inventory Diagnostics
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {/* Out of Stock Items */}
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#ef4444', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#ef4444' }}></span>
                Out of Stock ({alerts.outOfStock?.length || 0})
              </Typography>
              {alerts.outOfStock?.length === 0 ? (
                <Box sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: '16px', textAlign: 'center' }}>
                  <Typography variant="body2" sx={{ color: '#94a3b8', fontWeight: 600 }}>All items in stock</Typography>
                </Box>
              ) : (
                <List sx={{ maxHeight: 250, overflowY: 'auto', bgcolor: '#fef2f2', borderRadius: '16px', p: 1 }}>
                  {alerts.outOfStock?.map(prod => (
                    <ListItem key={prod.id} sx={{ py: 1, borderRadius: '12px', mb: 0.5, bgcolor: 'white', border: '1px solid #fee2e2' }}>
                      <ListItemIcon sx={{ minWidth: 36 }}><WarningIcon sx={{ fontSize: 20, color: '#ef4444' }} /></ListItemIcon>
                      <ListItemText 
                        primary={prod.name} 
                        secondary={`SKU: ${prod.sku || 'N/A'}`}
                        primaryTypographyProps={{ fontSize: '13px', fontWeight: 800, color: '#7f1d1d' }}
                        secondaryTypographyProps={{ fontSize: '11px', color: '#991b1b' }}
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </Grid>

            {/* Low Stock Items */}
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#f59e0b', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#f59e0b' }}></span>
                Low Stock ({alerts.lowStock?.length || 0})
              </Typography>
              {alerts.lowStock?.length === 0 ? (
                <Box sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: '16px', textAlign: 'center' }}>
                  <Typography variant="body2" sx={{ color: '#94a3b8', fontWeight: 600 }}>Stock levels healthy</Typography>
                </Box>
              ) : (
                <List sx={{ maxHeight: 250, overflowY: 'auto', bgcolor: '#fffbeb', borderRadius: '16px', p: 1 }}>
                  {alerts.lowStock?.map(prod => (
                    <ListItem key={prod.id} sx={{ py: 1, borderRadius: '12px', mb: 0.5, bgcolor: 'white', border: '1px solid #fef3c7' }}>
                      <ListItemIcon sx={{ minWidth: 36 }}><WarningIcon sx={{ fontSize: 20, color: '#f59e0b' }} /></ListItemIcon>
                      <ListItemText 
                        primary={prod.name} 
                        secondary={`Qty Left: ${prod.stock_quantity}`}
                        primaryTypographyProps={{ fontSize: '13px', fontWeight: 800, color: '#92400e' }}
                        secondaryTypographyProps={{ fontSize: '11px', color: '#b45309' }}
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </Grid>
          </Grid>
        </Card>
      </Box>
    </Box>
  );
}
