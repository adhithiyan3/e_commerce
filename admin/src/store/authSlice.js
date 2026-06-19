import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

export const loginAdmin = createAsyncThunk(
  'auth/loginAdmin',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      const { user, token } = res.data.data;
      if (user.role !== 'admin') {
        return rejectWithValue('Access denied. Admin privileges required.');
      }
      localStorage.setItem('admin_token', token);
      return { user, token };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Login failed');
    }
  }
);

export const loadAdminProfile = createAsyncThunk(
  'auth/loadAdminProfile',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/auth/me');
      const { user } = res.data.data;
      if (user.role !== 'admin') {
        localStorage.removeItem('admin_token');
        return rejectWithValue('Not authorized');
      }
      return user;
    } catch (err) {
      localStorage.removeItem('admin_token');
      return rejectWithValue(err.response?.data?.message || 'Profile loading failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('admin_token'),
    loading: false,
    error: null
  },
  reducers: {
    logoutAdmin: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      localStorage.removeItem('admin_token');
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Load Profile
      .addCase(loadAdminProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadAdminProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loadAdminProfile.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.error = action.payload;
      });
  }
});

export const { logoutAdmin, clearError } = authSlice.actions;
export default authSlice.reducer;
