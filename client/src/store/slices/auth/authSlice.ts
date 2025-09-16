import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from './authTypes';
import { login, fetchUser, logout } from './authThunks';

const initialState: AuthState = {
  token: localStorage.getItem('token') || null,
  user: localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user') as string)
    : null,
  loading: false,
  errors: null,
  message: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // logout: (state) => {
    //   state.token = null;
    //   state.user = null;
    //   localStorage.removeItem('token');
    //   localStorage.removeItem('user');
    // },
  },
  extraReducers: (builder) => {
    builder
      // login cases
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.message = null;
      }).addCase(login.fulfilled, (state, action: PayloadAction<{ access_token: string; user: User }>) => {
        localStorage.setItem('token', action.payload.access_token);
        localStorage.setItem('user', JSON.stringify(action.payload.user));

        state.loading = false;
        state.token = action.payload.access_token;
        state.user = action.payload.user;

      }).addCase(login.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.message = action.payload?.message
        state.errors = action.payload?.errors
      })

      // fetchUser cases
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
      }).addCase(fetchUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.user = action.payload;
      }).addCase(fetchUser.rejected, (state) => {
        state.loading = false;
        state.user = null;
      })
      .addCase(logout.pending, (state) => {
      }).addCase(logout.fulfilled, (state, action: PayloadAction<any>) => {
        state.token = null;
        state.user = null;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }).addCase(logout.rejected, (state) => {
      });

  },
});

export const {  } = authSlice.actions;
export default authSlice.reducer;
