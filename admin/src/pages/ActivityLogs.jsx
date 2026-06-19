import React, { useState, useEffect } from 'react';
import { 
  Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Typography, CircularProgress
} from '@mui/material';
import api from '../services/api';

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/logs')
      .then(res => setLogs(res.data.data || []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleString('en-IN');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 800 }}>Audit Activity Logs</Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 12 }}><CircularProgress /></Box>
      ) : (
        <TableContainer component={Card} sx={{ borderRadius: '16px', border: '1px solid #f1f5f9' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f8fafc' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Timestamp</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Admin Name</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Admin Email</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Action</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Entity Type</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Entity ID</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>IP Address</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {logs.map((log) => (
                <TableRow key={log.id} hover>
                  <TableCell>{formatDate(log.created_at)}</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{log.user?.name || 'System'}</TableCell>
                  <TableCell>{log.user?.email || '-'}</TableCell>
                  <TableCell>
                    <span 
                      style={{
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontWeight: 'bold',
                        backgroundColor: 
                          log.action.includes('CREATE') ? '#ecfdf5' : 
                          log.action.includes('DELETE') ? '#fef2f2' : 
                          '#eff6ff',
                        color: 
                          log.action.includes('CREATE') ? '#047857' : 
                          log.action.includes('DELETE') ? '#b91c1c' : 
                          '#1d4ed8'
                      }}
                    >
                      {log.action}
                    </span>
                  </TableCell>
                  <TableCell sx={{ textTransform: 'capitalize' }}>{log.entity_type || '-'}</TableCell>
                  <TableCell>{log.entity_id || '-'}</TableCell>
                  <TableCell sx={{ color: '#64748b', fontSize: '12px' }}>{log.ip_address || '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}
