import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import debateReducer from './slices/debateSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    debate: debateReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
