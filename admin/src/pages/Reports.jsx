import React, { useState, useEffect } from 'react';
import { 
  Box, Card, Grid, Typography, TextField, CircularProgress, Button, Alert,
  Table, TableBody, TableCell, TableContainer, TableRow, Paper, Divider,
  TableHead, Avatar
} from '@mui/material';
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
  ArcElement,
  Filler
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import { Refresh as RefreshIcon, TrendingUp, ShoppingBag, MonetizationOn, Inventory } from '@mui/icons-material';
import api from '../services/api';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

export default function Reports() {
  const [salesData, setSalesData] = useState(null);
  const [revenueData, setRevenueData] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Date filters
  const getPastDateStr = (daysAgo) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString().split('T')[0];
  };

  const [startDate, setStartDate] = useState(getPastDateStr(30));
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  const fetchReports = () => {
    setLoading(true);
    setError(null);
    const params = `?start_date=${startDate}&end_date=${endDate}`;
    
    Promise.all([
      api.get(`/reports/sales${params}`),
      api.get(`/reports/revenue${params}`),
      api.get('/reports/top-products?limit=5')
    ])
      .then(([salesRes, revRes, topRes]) => {
        setSalesData(salesRes.data.data);
        setRevenueData(revRes.data.data);
        setTopProducts(topRes.data.data.products || []);
      })
      .catch(err => {
        console.error('Error fetching reports:', err);
        setError('Failed to fetch sales reports. Please check your network and date range and retry.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchReports();
  }, [startDate, endDate]);

  // Chart configuration
  const lineChartData = {
    labels: salesData?.sales?.map(s => s.date).reverse() || [],
    datasets: [
      {
        label: 'Daily Revenue (₹)',
        data: salesData?.sales?.map(s => parseFloat(s.total_revenue || 0)).reverse() || [],
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        tension: 0.4,
        fill: true,
        borderWidth: 3,
        pointBackgroundColor: '#4f46e5',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0f172a',
        padding: 12,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
        displayColors: false,
        callbacks: {
          label: (context) => `₹${context.parsed.y.toLocaleString('en-IN')}`
        }
      }
    },
    scales: {
      x: { grid: { display: false, drawBorder: false } },
      y: {
        grid: { color: '#f1f5f9', drawBorder: false },
        ticks: {
          callback: (value) => '₹' + value,
          color: '#64748b',
          font: { weight: '600' }
        }
      }
    }
  };

  const paymentMethods = revenueData?.byPaymentMethod || [];
  const doughnutChartData = {
    labels: paymentMethods.map(pm => pm.payment_method.toUpperCase()) || [],
    datasets: [
      {
        label: 'Revenue (₹)',
        data: paymentMethods.map(pm => parseFloat(pm.revenue || 0)) || [],
        backgroundColor: ['#10b981', '#6366f1', '#f59e0b', '#ef4444'],
        borderWidth: 0,
        hoverOffset: 4
      }
    ]
  };

  const orderStatuses = revenueData?.byStatus || [];
  const barChartData = {
    labels: orderStatuses.map(s => s.status.toUpperCase().replace(/_/g, ' ')) || [],
    datasets: [
      {
        label: 'Orders Count',
        data: orderStatuses.map(s => parseInt(s.count || 0)) || [],
        backgroundColor: '#3b82f6',
        hoverBackgroundColor: '#2563eb',
        borderRadius: 8,
        barPercentage: 0.6
      }
    ]
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false, drawBorder: false } },
      y: {
        grid: { color: '#f1f5f9', drawBorder: false },
        ticks: { stepSize: 1, color: '#64748b', font: { weight: '600' } }
      }
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Header section with inline date range selector */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a', letterSpacing: -0.5 }}>
            Analytics & Reports
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
            Analyze store revenue breakdown, payment channels, and order distribution.
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            label="Start Date"
            type="date"
            size="small"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            InputProps={{ sx: { borderRadius: '12px', bgcolor: 'white' } }}
          />
          <TextField
            label="End Date"
            type="date"
            size="small"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            InputProps={{ sx: { borderRadius: '12px', bgcolor: 'white' } }}
          />
          <Button 
            variant="outlined" 
            startIcon={<RefreshIcon />} 
            onClick={fetchReports}
            sx={{ 
              borderRadius: '12px', 
              textTransform: 'none', 
              borderColor: '#e2e8f0', 
              color: '#0f172a', 
              bgcolor: 'white', 
              fontWeight: 700,
              px: 3, py: 1,
              '&:hover': { borderColor: '#cbd5e1', bgcolor: '#f8fafc' } 
            }}
          >
            Reload
          </Button>
        </Box>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 18, gap: 2 }}>
          <CircularProgress size={48} sx={{ color: '#4f46e5' }} />
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>Analyzing data...</Typography>
        </Box>
      ) : error ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 6, gap: 3 }}>
          <Alert severity="error" sx={{ width: '100%', maxWidth: 600, borderRadius: '16px' }}>{error}</Alert>
          <Button variant="contained" startIcon={<RefreshIcon />} onClick={fetchReports} sx={{ bgcolor: '#4f46e5', '&:hover': { bgcolor: '#4338ca' }, textTransform: 'none', borderRadius: '12px', px: 4, py: 1, fontWeight: 700 }}>
            Retry Loading
          </Button>
        </Box>
      ) : (
        <>
          {/* Key Metrics Cards Row */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, width: '100%' }}>
            {/* Revenue Card */}
            <Card sx={{ p: 3, borderRadius: '24px', border: 'none', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: 'white', flex: '1 1 200px', minWidth: '200px', position: 'relative', overflow: 'hidden', boxShadow: '0 10px 25px -5px rgba(16, 185, 129, 0.4)' }}>
              <MonetizationOn sx={{ position: 'absolute', right: -20, bottom: -20, fontSize: 140, opacity: 0.1, transform: 'rotate(-15deg)' }} />
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, opacity: 0.9, textTransform: 'uppercase', letterSpacing: 0.5 }}>Total Revenue</Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, mt: 1 }}>
                  ₹{parseFloat(salesData?.summary?.total_revenue || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 600, mt: 2, display: 'block', opacity: 0.8 }}>For selected period</Typography>
              </Box>
            </Card>

            {/* Orders Card */}
            <Card sx={{ p: 3, borderRadius: '24px', border: 'none', background: 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)', color: 'white', flex: '1 1 200px', minWidth: '200px', position: 'relative', overflow: 'hidden', boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4)' }}>
              <ShoppingBag sx={{ position: 'absolute', right: -20, bottom: -20, fontSize: 140, opacity: 0.1, transform: 'rotate(-15deg)' }} />
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, opacity: 0.9, textTransform: 'uppercase', letterSpacing: 0.5 }}>Total Orders</Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, mt: 1 }}>
                  {salesData?.summary?.total_orders || 0}
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 600, mt: 2, display: 'block', opacity: 0.8 }}>For selected period</Typography>
              </Box>
            </Card>

            {/* AOV Card */}
            <Card sx={{ p: 3, borderRadius: '24px', border: 'none', background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: 'white', flex: '1 1 200px', minWidth: '200px', position: 'relative', overflow: 'hidden', boxShadow: '0 10px 25px -5px rgba(245, 158, 11, 0.4)' }}>
              <TrendingUp sx={{ position: 'absolute', right: -20, bottom: -20, fontSize: 140, opacity: 0.1, transform: 'rotate(-15deg)' }} />
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, opacity: 0.9, textTransform: 'uppercase', letterSpacing: 0.5 }}>Avg Order Value</Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, mt: 1 }}>
                  ₹{salesData?.summary?.total_orders ? (salesData.summary.total_revenue / salesData.summary.total_orders).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 600, mt: 2, display: 'block', opacity: 0.8 }}>For selected period</Typography>
              </Box>
            </Card>

            {/* Top Products Card */}
            <Card sx={{ p: 3, borderRadius: '24px', border: 'none', background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)', color: 'white', flex: '1 1 200px', minWidth: '200px', position: 'relative', overflow: 'hidden', boxShadow: '0 10px 25px -5px rgba(236, 72, 153, 0.4)' }}>
              <Inventory sx={{ position: 'absolute', right: -20, bottom: -20, fontSize: 140, opacity: 0.1, transform: 'rotate(-15deg)' }} />
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, opacity: 0.9, textTransform: 'uppercase', letterSpacing: 0.5 }}>Top Products</Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, mt: 1 }}>
                  {topProducts.length}
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 600, mt: 2, display: 'block', opacity: 0.8 }}>Items tracked</Typography>
              </Box>
            </Card>
          </Box>

          {/* Charts & Reports Flex Grid */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, width: '100%', mt: 1 }}>
            {/* Sales Trend Line Chart */}
            <Card sx={{ p: 4, borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)', flex: '1 1 100%', minWidth: '300px', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" sx={{ fontWeight: 900, color: '#0f172a', mb: 3 }}>Revenue Trend</Typography>
              <Box sx={{ height: 360, position: 'relative', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexGrow: 1 }}>
                {salesData?.sales?.length === 0 ? (
                  <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No sales logged in this period.</Typography>
                ) : (
                  <Line data={lineChartData} options={lineChartOptions} />
                )}
              </Box>
            </Card>

            {/* Payment Method Distribution */}
            <Card sx={{ p: 4, borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)', flex: '1 1 380px', minWidth: '300px', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" sx={{ fontWeight: 900, color: '#0f172a', mb: 3 }}>Payment Channels</Typography>
              <Box sx={{ height: 300, position: 'relative', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexGrow: 1 }}>
                {paymentMethods.length === 0 ? (
                  <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No payment statistics.</Typography>
                ) : (
                  <Doughnut data={doughnutChartData} options={{ maintainAspectRatio: false, cutout: '75%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20, font: { weight: 'bold' } } } } }} />
                )}
              </Box>
            </Card>

            {/* Top Products Table */}
            <Card sx={{ p: 4, borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)', flex: '1 1 380px', minWidth: '300px', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" sx={{ fontWeight: 900, color: '#0f172a', mb: 2 }}>Top Selling Products</Typography>
              {topProducts.length === 0 ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexGrow: 1, py: 6 }}>
                  <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No products sold yet.</Typography>
                </Box>
              ) : (
                <TableContainer component={Box} sx={{ width: '100%', flexGrow: 1, overflowX: 'auto' }}>
                  <Table size="small" sx={{ minWidth: 400 }}>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: '1px solid #f1f5f9', pb: 2 }}>Product</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: '1px solid #f1f5f9', pb: 2 }} align="right">Orders</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: '1px solid #f1f5f9', pb: 2 }} align="right">Qty</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: '1px solid #f1f5f9', pb: 2 }} align="right">Revenue</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {topProducts.map((prod, idx) => (
                        <TableRow key={prod.product_id} hover sx={{ '&:last-child td': { border: 0 } }}>
                          <TableCell sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 2 }}>
                            <Avatar sx={{ bgcolor: '#f1f5f9', color: '#64748b', width: 32, height: 32, fontSize: '0.875rem', fontWeight: 800 }}>
                              {idx + 1}
                            </Avatar>
                            <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a', maxWidth: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {prod.product_name}
                            </Typography>
                          </TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, color: '#64748b' }}>{prod.total_orders}</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, color: '#64748b' }}>{prod.total_sold}</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800, color: '#10b981' }}>
                            ₹{parseFloat(prod.total_revenue || 0).toLocaleString('en-IN')}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Card>

            {/* Order status Bar Chart */}
            <Card sx={{ p: 4, borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)', flex: '1 1 100%', minWidth: '300px', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" sx={{ fontWeight: 900, color: '#0f172a', mb: 3 }}>Order Breakdown by Status</Typography>
              <Box sx={{ height: 320, position: 'relative', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexGrow: 1 }}>
                {orderStatuses.length === 0 ? (
                  <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No status statistics.</Typography>
                ) : (
                  <Bar data={barChartData} options={barChartOptions} />
                )}
              </Box>
            </Card>
          </Box>
        </>
      )}
    </Box>
  );
}
