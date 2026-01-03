import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice'; // make sure the path is correct

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;
