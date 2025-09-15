import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/auth/authSlice';
import contactReducer from './slices/contacts/contactSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    contact: contactReducer,
  },
});

// Types for hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
