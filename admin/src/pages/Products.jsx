import React, { useState, useEffect } from 'react';
import { 
  Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Button, Typography, TextField, Dialog, DialogTitle, DialogContent, DialogActions,
  IconButton, CircularProgress, MenuItem, Checkbox, FormControlLabel, Chip, Divider, Grid
} from '@mui/material';
import { 
  Edit as EditIcon, 
  Add as AddIcon, 
  PhotoCamera as PhotoIcon, 
  Search as SearchIcon,
  FilterList as FilterIcon,
  Category as CategoryIcon,
  Layers as StockIcon,
  ToggleOn as StatusIcon,
  Delete as DeleteIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon
} from '@mui/icons-material';
import api from '../services/api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [filterSearch, setFilterSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterStock, setFilterStock] = useState('all');

  // Modals state
  const [open, setOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [imageProductId, setImageProductId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [productImageFile, setProductImageFile] = useState(null);

  // Nested category creation states
  const [newCategoryOpen, setNewCategoryOpen] = useState(false);
  const [newCategoryForm, setNewCategoryForm] = useState({ name: '', description: '', status: 'active' });

  const [form, setForm] = useState({
    category_id: '', name: '', slug: '', description: '', short_description: '',
    price: '', compare_price: '', sku: '', stock_quantity: '', status: 'active', featured: false
  });

  const fetchCategories = () => {
    api.get('/categories')
      .then(res => setCategories(res.data.data.categories || []))
      .catch(err => console.error(err));
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = '/products?limit=100';
      if (filterSearch) url += `&search=${encodeURIComponent(filterSearch)}`;
      if (filterCategory) url += `&category_id=${filterCategory}`;
      if (filterStatus) url += `&status=${filterStatus}`;
      
      const prodRes = await api.get(url);
      let items = prodRes.data.data || [];
      
      // Client-side stock filtering
      if (filterStock === 'in_stock') {
        items = items.filter(p => p.stock_quantity > 5);
      } else if (filterStock === 'low_stock') {
        items = items.filter(p => p.stock_quantity > 0 && p.stock_quantity <= 5);
      } else if (filterStock === 'out_of_stock') {
        items = items.filter(p => p.stock_quantity === 0);
      }
      
      setProducts(items);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchProducts();
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [filterSearch, filterCategory, filterStatus, filterStock]);

  const handleOpen = (prod = null) => {
    setProductImageFile(null);
    if (prod) {
      setEditId(prod.id);
      setForm({
        category_id: prod.category_id ? String(prod.category_id) : '', name: prod.name, slug: prod.slug,
        description: prod.description || '', short_description: prod.short_description || '',
        price: prod.price, compare_price: prod.compare_price || '', sku: prod.sku,
        stock_quantity: prod.stock_quantity, status: prod.status, featured: prod.featured
      });
    } else {
      setEditId(null);
      setForm({
        category_id: categories[0]?.id ? String(categories[0].id) : '', name: '', slug: '', description: '', short_description: '',
        price: '', compare_price: '', sku: '', stock_quantity: '', status: 'active', featured: false
      });
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleNameChange = (e) => {
    const val = e.target.value;
    const slugVal = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    setForm({ ...form, name: val, slug: slugVal });
  };

  const handleCategoryChange = (e) => {
    const val = e.target.value;
    if (val === 'NEW_CATEGORY') {
      setNewCategoryOpen(true);
    } else {
      setForm({ ...form, category_id: val });
    }
  };

  const handleCreateCategory = (e) => {
    e.preventDefault();
    api.post('/categories', newCategoryForm)
      .then(res => {
        const newCat = res.data.data.category;
        api.get('/categories')
          .then(catRes => {
            const list = catRes.data.data.categories || [];
            setCategories(list);
            setForm(prev => ({ ...prev, category_id: String(newCat.id) }));
            setNewCategoryOpen(false);
            setNewCategoryForm({ name: '', description: '', status: 'active' });
          });
      })
      .catch(err => alert(err.response?.data?.message || 'Failed to create category'));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = editId 
        ? await api.put(`/products/${editId}`, form)
        : await api.post('/products', form);

      const prodId = editId || res.data.data.product.id;

      if (productImageFile) {
        const formData = new FormData();
        formData.append('images', productImageFile);

        await api.post(`/products/${prodId}/images`, formData);
      }

      fetchProducts();
      handleClose();
    } catch (err) {
      alert(err.response?.data?.message || 'Save failed');
    }
  };

  const handleOpenImageUpload = (productId) => {
    setImageProductId(productId);
    setSelectedFile(null);
    setImageOpen(true);
  };

  const handleImageUploadSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('images', selectedFile);

    api.post(`/products/${imageProductId}/images`, formData)
      .then(() => {
        fetchProducts();
        setSelectedFile(null);
        // Reset file input element if needed (it will reset because of key binding)
      })
      .catch(err => alert(err.response?.data?.message || 'Image upload failed'));
  };

  const handleSetPrimaryImage = (imageId) => {
    api.put(`/products/images/${imageId}/primary`)
      .then(() => {
        fetchProducts();
      })
      .catch(err => alert(err.response?.data?.message || 'Failed to set primary image'));
  };

  const handleDeleteImage = (imageId) => {
    if (!window.confirm('Are you sure you want to delete this image?')) return;
    api.delete(`/products/images/${imageId}`)
      .then(() => {
        fetchProducts();
      })
      .catch(err => alert(err.response?.data?.message || 'Failed to delete image'));
  };

  // Styled input configurations for modern filter inputs
  const filterInputProps = {
    variant: "outlined",
    size: "small",
    fullWidth: true,
    sx: {
      '& .MuiOutlinedInput-root': {
        borderRadius: '16px',
        bgcolor: '#f8fafc',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          bgcolor: '#fff',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#cbd5e1',
          }
        },
        '&.Mui-focused': {
          bgcolor: '#fff',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#6366f1',
            borderWidth: '2px'
          }
        }
      },
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: '#e2e8f0',
        borderRadius: '16px',
        transition: 'all 0.2s ease-in-out'
      },
      '& .MuiInputLabel-root': {
        fontWeight: 700,
        color: '#64748b',
        fontSize: '0.85rem',
        '&.Mui-focused': {
          color: '#6366f1'
        }
      }
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#0f172a', letterSpacing: -0.5 }}>
            Products
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
            Manage your store's inventory and product details.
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
          Add Product
        </Button>
      </Box>

      {/* Modern Quick Filters Bar */}
      <Card sx={{ 
        p: 3, 
        borderRadius: '24px', 
        border: '1px solid #f1f5f9', 
        boxShadow: '0 8px 30px -4px rgba(0,0,0,0.03)', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 2.5,
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Left accent bar */}
        <Box sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '5px', bgcolor: '#6366f1' }} />
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, ml: 0.5 }}>
          <Box sx={{ p: 1, bgcolor: '#eef2ff', color: '#6366f1', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FilterIcon sx={{ fontSize: '18px' }} />
          </Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#0f172a', fontSize: '0.9rem', letterSpacing: 0.2 }}>
            Search & Filter Inventory
          </Typography>
        </Box>

        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { 
            xs: '1fr', 
            sm: '1fr 1fr', 
            md: '2fr 1fr 1fr 1fr' 
          }, 
          gap: 2, 
          width: '100%' 
        }}>
          {/* Search field */}
          <TextField 
            placeholder="Search by SKU, product name, description..." 
            variant="outlined"
            size="small"
            value={filterSearch}
            onChange={(e) => setFilterSearch(e.target.value)}
            {...filterInputProps}
            InputProps={{ 
              startAdornment: <SearchIcon sx={{ color: '#94a3b8', mr: 1, fontSize: '20px' }} />
            }}
          />

          {/* Category Dropdown */}
          <TextField 
            label="Category" 
            select 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
            {...filterInputProps}
          >
            <MenuItem value="">All Categories</MenuItem>
            {categories.map(c => (
              <MenuItem key={c.id} value={String(c.id)}>{c.name}</MenuItem>
            ))}
          </TextField>

          {/* Stock Level Dropdown */}
          <TextField 
            label="Stock Level" 
            select 
            value={filterStock} 
            onChange={(e) => setFilterStock(e.target.value)}
            {...filterInputProps}
          >
            <MenuItem value="all">All Inventory</MenuItem>
            <MenuItem value="in_stock">In Stock (&gt; 5)</MenuItem>
            <MenuItem value="low_stock">Low Stock (1 - 5)</MenuItem>
            <MenuItem value="out_of_stock">Out of Stock (0)</MenuItem>
          </TextField>

          {/* Status Dropdown */}
          <TextField 
            label="Status" 
            select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            {...filterInputProps}
          >
            <MenuItem value="">All Statuses</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>
        </Box>
      </Card>

      {loading ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 12, gap: 2 }}>
          <CircularProgress size={48} sx={{ color: '#6366f1' }} />
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600 }}>Loading inventory...</Typography>
        </Box>
      ) : (
        <Card sx={{ borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.03)', overflow: 'hidden' }}>
          <TableContainer sx={{ width: '100%' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>SKU</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Category</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Price</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Stock</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#64748b', borderBottom: 'none', py: 2 }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 8, color: '#94a3b8' }}>
                      No products found. Modify filters or add a new product.
                    </TableCell>
                  </TableRow>
                ) : products.map((prod) => (
                  <TableRow key={prod.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>{prod.sku}</TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#0f172a' }}>
                      {prod.name}
                      {prod.featured && (
                        <Chip size="small" label="Featured" sx={{ ml: 1, height: '20px', fontSize: '10px', bgcolor: '#fef3c7', color: '#b45309', fontWeight: 800 }} />
                      )}
                    </TableCell>
                    <TableCell sx={{ color: '#475569', fontWeight: 500 }}>{prod.category?.name || '-'}</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>₹{parseFloat(prod.price).toFixed(2)}</TableCell>
                    <TableCell>
                      <span style={{
                        fontWeight: 'bold',
                        color: prod.stock_quantity <= 5 ? '#ef4444' : '#10b981'
                      }}>
                        {prod.stock_quantity}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={prod.status.toUpperCase()} 
                        size="small"
                        sx={{ 
                          bgcolor: prod.status === 'active' ? '#ecfdf5' : '#fef2f2', 
                          color: prod.status === 'active' ? '#047857' : '#b91c1c', 
                          fontSize: '10px', 
                          fontWeight: 800, 
                          borderRadius: '8px',
                          border: `1px solid ${prod.status === 'active' ? '#047857' : '#b91c1c'}20`
                        }} 
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                        <IconButton 
                          onClick={() => handleOpenImageUpload(prod.id)} 
                          size="small" 
                          sx={{ color: '#6366f1', bgcolor: '#eef2ff', '&:hover': { bgcolor: '#e0e7ff' }, borderRadius: '8px' }}
                        >
                          <PhotoIcon fontSize="small" />
                        </IconButton>
                        <IconButton 
                          onClick={() => handleOpen(prod)} 
                          size="small" 
                          sx={{ color: '#10b981', bgcolor: '#ecfdf5', '&:hover': { bgcolor: '#d1fae5' }, borderRadius: '8px' }}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}

      {/* Product Create / Edit Modal */}
      <Dialog 
        open={open} 
        onClose={handleClose} 
        maxWidth="md" 
        fullWidth
        PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, fontSize: '1.25rem', pb: 1 }}>
          {editId ? 'Edit Product' : 'Create New Product'}
        </DialogTitle>
        <Divider sx={{ mx: 3 }} />
        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 3 }}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField 
                label="Category" 
                select 
                fullWidth 
                required
                value={form.category_id ? String(form.category_id) : ''} 
                onChange={handleCategoryChange}
                InputProps={{ sx: { borderRadius: '12px' } }}
              >
                {categories.map(c => (
                  <MenuItem key={c.id} value={String(c.id)}>{c.name}</MenuItem>
                ))}
                <MenuItem value="NEW_CATEGORY" sx={{ fontStyle: 'italic', color: '#4f46e5', fontWeight: 'bold' }}>
                  + Add New Category
                </MenuItem>
              </TextField>
              <TextField 
                label="SKU" 
                fullWidth 
                required 
                value={form.sku} 
                onChange={(e) => setForm({ ...form, sku: e.target.value })} 
                InputProps={{ sx: { borderRadius: '12px' } }}
              />
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField 
                label="Product Name" 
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
            </Box>

            <TextField 
              label="Short Description" 
              fullWidth 
              value={form.short_description} 
              onChange={(e) => setForm({ ...form, short_description: e.target.value })} 
              InputProps={{ sx: { borderRadius: '12px' } }}
            />

            <TextField 
              label="Full Description" 
              fullWidth 
              multiline 
              rows={4} 
              value={form.description} 
              onChange={(e) => setForm({ ...form, description: e.target.value })} 
              InputProps={{ sx: { borderRadius: '12px' } }}
            />

            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField 
                label="Price (₹)" 
                type="number" 
                fullWidth 
                required 
                value={form.price} 
                onChange={(e) => setForm({ ...form, price: e.target.value })} 
                InputProps={{ sx: { borderRadius: '12px' } }}
              />
              <TextField 
                label="Compare at Price (₹)" 
                type="number" 
                fullWidth 
                value={form.compare_price} 
                onChange={(e) => setForm({ ...form, compare_price: e.target.value })} 
                InputProps={{ sx: { borderRadius: '12px' } }}
              />
              <TextField 
                label="Stock Quantity" 
                type="number" 
                fullWidth 
                required 
                value={form.stock_quantity} 
                onChange={(e) => setForm({ ...form, stock_quantity: e.target.value })} 
                InputProps={{ sx: { borderRadius: '12px' } }}
              />
            </Box>

            <Box sx={{ p: 3, border: '2px dashed #cbd5e1', borderRadius: '16px', textAlign: 'center', bgcolor: '#f8fafc' }}>
              <PhotoIcon sx={{ fontSize: 32, color: '#94a3b8', mb: 1 }} />
              <Typography variant="body2" sx={{ color: '#64748b', mb: 1, fontWeight: 500 }}>
                {productImageFile ? productImageFile.name : 'Select a primary image (optional)'}
              </Typography>
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => setProductImageFile(e.target.files[0])}
                style={{ width: '100%', cursor: 'pointer' }}
              />
            </Box>

            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2, bgcolor: '#f8fafc', borderRadius: '16px' }}>
              <TextField 
                label="Status" 
                select 
                fullWidth 
                value={form.status} 
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                InputProps={{ sx: { borderRadius: '12px', bgcolor: 'white' } }}
              >
                <MenuItem value="active">Active (Visible)</MenuItem>
                <MenuItem value="inactive">Inactive (Hidden)</MenuItem>
              </TextField>
              <FormControlLabel
                control={
                  <Checkbox 
                    checked={form.featured} 
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    sx={{ color: '#4f46e5', '&.Mui-checked': { color: '#4f46e5' } }}
                  />
                }
                label={<Typography sx={{ fontWeight: 600, color: '#0f172a' }}>Feature Product</Typography>}
                sx={{ ml: 1, minWidth: '180px' }}
              />
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 1 }}>
            <Button onClick={handleClose} sx={{ color: '#64748b', fontWeight: 700, borderRadius: '12px', px: 3 }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" sx={{ bgcolor: '#4f46e5', '&:hover': { bgcolor: '#4338ca' }, borderRadius: '12px', px: 4, fontWeight: 700, textTransform: 'none' }}>
              {editId ? 'Save Changes' : 'Create Product'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Image Upload Dialog */}
      <Dialog open={imageOpen} onClose={() => setImageOpen(false)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}>
        <DialogTitle sx={{ fontWeight: 900, pb: 1 }}>Product Images</DialogTitle>
        <Divider sx={{ mx: 3 }} />
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 3 }}>
          {/* Existing Images Section */}
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a' }}>
            Existing Images
          </Typography>
          <Grid container spacing={2}>
            {products.find(p => p.id === imageProductId)?.images?.length === 0 ? (
              <Grid item xs={12}>
                <Typography variant="body2" sx={{ color: '#94a3b8', fontStyle: 'italic' }}>
                  No images uploaded for this product yet.
                </Typography>
              </Grid>
            ) : (
              products.find(p => p.id === imageProductId)?.images?.map((img) => (
                <Grid item xs={12} sm={6} md={4} key={img.id}>
                  <Card sx={{ 
                    position: 'relative', 
                    borderRadius: '16px', 
                    overflow: 'hidden', 
                    border: img.is_primary ? '2px solid #6366f1' : '1px solid #e2e8f0',
                    boxShadow: img.is_primary ? '0 4px 12px rgba(99, 102, 241, 0.15)' : 'none'
                  }}>
                    <Box sx={{ position: 'relative', pt: '100%', bgcolor: '#f8fafc' }}>
                      <img 
                        src={img.image_url.startsWith('http') ? img.image_url : `http://localhost:5000${img.image_url}`} 
                        alt="Product"
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      {img.is_primary && (
                        <Chip 
                          label="Primary" 
                          size="small" 
                          sx={{ 
                            position: 'absolute', 
                            top: 8, 
                            left: 8, 
                            bgcolor: '#6366f1', 
                            color: 'white',
                            fontWeight: 800,
                            borderRadius: '8px'
                          }} 
                        />
                      )}
                    </Box>
                    <Box sx={{ p: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#f8fafc' }}>
                      <Button
                        size="small"
                        startIcon={img.is_primary ? <StarIcon sx={{ color: '#eab308' }} /> : <StarBorderIcon />}
                        disabled={img.is_primary}
                        onClick={() => handleSetPrimaryImage(img.id)}
                        sx={{ 
                          textTransform: 'none', 
                          fontWeight: 600,
                          color: img.is_primary ? '#eab308' : '#64748b'
                        }}
                      >
                        {img.is_primary ? 'Primary' : 'Set Primary'}
                      </Button>
                      <IconButton 
                        size="small" 
                        color="error" 
                        onClick={() => handleDeleteImage(img.id)}
                        sx={{ bgcolor: '#fef2f2', '&:hover': { bgcolor: '#fee2e2' }, borderRadius: '8px' }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Card>
                </Grid>
              ))
            )}
          </Grid>

          <Divider sx={{ my: 1 }} />

          {/* Upload Form Section */}
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a' }}>
            Upload New Image
          </Typography>
          <form onSubmit={handleImageUploadSubmit}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ p: 4, border: '2px dashed #cbd5e1', borderRadius: '16px', textAlign: 'center', bgcolor: '#f8fafc' }}>
                <PhotoIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 2 }} />
                <Typography variant="body2" sx={{ color: '#64748b', mb: 2, fontWeight: 500 }}>
                  Select a high-quality image (PNG, JPG, JPEG).
                </Typography>
                <input 
                  key={selectedFile ? 'has-file' : 'no-file'}
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  required
                  style={{ width: '100%', cursor: 'pointer' }}
                />
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                <Button onClick={() => setImageOpen(false)} sx={{ color: '#64748b', fontWeight: 700, borderRadius: '12px' }}>
                  Close
                </Button>
                <Button type="submit" variant="contained" sx={{ bgcolor: '#10b981', '&:hover': { bgcolor: '#059669' }, borderRadius: '12px', fontWeight: 700, textTransform: 'none' }}>
                  Upload Image
                </Button>
              </Box>
            </Box>
          </form>
        </DialogContent>
      </Dialog>

      {/* Create Category Dialog */}
      <Dialog open={newCategoryOpen} onClose={() => setNewCategoryOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}>
        <DialogTitle sx={{ fontWeight: 900, pb: 1 }}>New Category</DialogTitle>
        <Divider sx={{ mx: 3 }} />
        <form onSubmit={handleCreateCategory}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 3 }}>
            <TextField 
              label="Category Name" 
              fullWidth 
              required 
              value={newCategoryForm.name} 
              onChange={(e) => setNewCategoryForm({ ...newCategoryForm, name: e.target.value })} 
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
            <TextField 
              label="Description" 
              fullWidth 
              multiline 
              rows={2} 
              value={newCategoryForm.description} 
              onChange={(e) => setNewCategoryForm({ ...newCategoryForm, description: e.target.value })} 
              InputProps={{ sx: { borderRadius: '12px' } }}
            />
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 1 }}>
            <Button onClick={() => setNewCategoryOpen(false)} sx={{ color: '#64748b', fontWeight: 700, borderRadius: '12px' }}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ bgcolor: '#4f46e5', '&:hover': { bgcolor: '#4338ca' }, borderRadius: '12px', fontWeight: 700, textTransform: 'none' }}>
              Create Category
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
