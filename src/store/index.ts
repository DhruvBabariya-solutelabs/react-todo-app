import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import todosReducer from './todosSlice';

// Configure Redux store
export const store = configureStore({
  reducer: {
    auth: authReducer,
    todos: todosReducer,
  },
});

// Export types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
