import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../../api/client';
import { User } from './authTypes';

// Login thunk
export const login = createAsyncThunk('auth/login', async ({ email, password }: { email: string; password: string }, thunkAPI) => {
    try {
      const res = await api.post<{ access_token: string; user: User }>('/auth/login', {
        email,
        password,
      });
      return res.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response?.data || 'Login failed');
    }
  }
);

// Fetch current user thunk
export const fetchUser = createAsyncThunk('auth/fetchUser', async ({name, newPassword}: {name?: string; newPassword?: string}, thunkAPI) => {
    try {
      const res = await api.get<User>('/auth/me');
      return res.data;
    } catch {
      return thunkAPI.rejectWithValue('Failed to fetch user');
    }
  }
);

// Logout thunk
export const logout = createAsyncThunk('auth/logout', async (_, thunkAPI) => {
    try {
      await api.post('/auth/logout');
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response?.data || 'Logout failed');
    }
  }
);
