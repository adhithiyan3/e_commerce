import React, { useState, useEffect } from 'react';
import { 
  Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Button, Typography, TextField, Dialog, DialogTitle, DialogContent, DialogActions,
  IconButton, CircularProgress, MenuItem, Chip, Divider
} from '@mui/material';
import { Edit as EditIcon, Add as AddIcon } from '@mui/icons-material';
import api from '../services/api';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal state
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: '', slug: '', description: '', status: 'active' });

  const fetchCategories = () => {
    setLoading(true);
    api.get('/categories')
      .then(res => setCategories(res.data.data.categories || []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleOpen = (cat = null) => {
    if (cat) {
      setEditId(cat.id);
      setForm({ name: cat.name, slug: cat.slug, description: cat.description || '', status: cat.status });
    } else {
      setEditId(null);
      setForm({ name: '', slug: '', description: '', status: 'active' });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleNameChange = (e) => {
    const val = e.target.value;
    const slugVal = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    setForm({ ...form, name: val, slug: slugVal });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const action = editId 
      ? api.put(`/categories/${editId}`, form)
      : api.post('/categories', form);

    action
      .then(() => {
        fetchCategories();
        handleClose();
      })
      .catch(err => alert(err.response?.data?.message || 'Save failed'));
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a', letterSpacing: -0.5 }}>
            Categories
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
            Organize products into hierarchical groups.
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={() => handleOpen()}
          sx={{ 
            bgcolor: '#4f46e5', 
            '&:hover': { bgcolor: '#4338ca', transform: 'translateY(-1px)', boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)' }, 
            textTransform: 'none', 
            borderRadius: '12px',
            px: 3, py: 1.5,
            fontWeight: 700,
            transition: 'all 0.2s ease-in-out'
          }}
        >
          Add Category
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 12, gap: 2 }}>
          <CircularProgress size={48} sx={{ color: '#6366f1' }} />
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>Loading categories...</Typography>
        </Box>
      ) : (
        <Card sx={{ borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)', overflow: 'hidden' }}>
          <TableContainer sx={{ width: '100%' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Slug</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {categories.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 8, color: '#94a3b8' }}>
                      No categories defined yet.
                    </TableCell>
                  </TableRow>
                ) : categories.map((cat) => (
                  <TableRow key={cat.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>{cat.name}</TableCell>
                    <TableCell sx={{ color: '#64748b', fontFamily: 'monospace' }}>{cat.slug}</TableCell>
                    <TableCell sx={{ color: '#475569', fontWeight: 500, maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {cat.description || '-'}
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={cat.status.toUpperCase()} 
                        size="small"
                        sx={{ 
                          bgcolor: cat.status === 'active' ? '#ecfdf5' : '#fef2f2', 
                          color: cat.status === 'active' ? '#047857' : '#b91c1c', 
                          fontSize: '10px', 
                          fontWeight: 800, 
                          borderRadius: '8px',
                          border: `1px solid ${cat.status === 'active' ? '#047857' : '#b91c1c'}20`
                        }} 
                      />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton 
                        onClick={() => handleOpen(cat)} 
                        size="small" 
                        sx={{ color: '#10b981', bgcolor: '#ecfdf5', '&:hover': { bgcolor: '#d1fae5' }, borderRadius: '8px' }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}

      {/* Add / Edit Dialog */}
      <Dialog 
        open={open} 
        onClose={handleClose} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, fontSize: '1.25rem', pb: 1 }}>
          {editId ? 'Edit Category' : 'Create New Category'}
        </DialogTitle>
        <Divider sx={{ mx: 3 }} />
        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 3 }}>
            <TextField 
              label="Name" 
              fullWidth 
              required 
              value={form.name} 
              onChange={handleNameChange} 
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
            <TextField 
              label="URL Slug" 
              fullWidth 
              required 
              value={form.slug} 
              onChange={(e) => setForm({ ...form, slug: e.target.value })} 
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
            <TextField 
              label="Description" 
              fullWidth 
              multiline 
              rows={3} 
              value={form.description} 
              onChange={(e) => setForm({ ...form, description: e.target.value })} 
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
            <Box sx={{ p: 2, bgcolor: '#f8fafc', borderRadius: '16px' }}>
              <TextField 
                label="Visibility Status" 
                select 
                fullWidth 
                value={form.status} 
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                InputProps={{ sx: { borderRadius: '12px', bgcolor: 'white' } }}
              >
                <MenuItem value="active">Active (Visible)</MenuItem>
                <MenuItem value="inactive">Inactive (Hidden)</MenuItem>
              </TextField>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 1 }}>
            <Button onClick={handleClose} sx={{ color: '#64748b', fontWeight: 700, borderRadius: '12px', px: 3 }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" sx={{ bgcolor: '#4f46e5', '&:hover': { bgcolor: '#4338ca' }, borderRadius: '12px', px: 4, fontWeight: 700, textTransform: 'none' }}>
              {editId ? 'Save Changes' : 'Create Category'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
