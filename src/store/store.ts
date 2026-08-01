import { configureStore } from '@reduxjs/toolkit';
import { reducers } from './combineRedusers';

export const store = configureStore({
  reducer: reducers,
});

export type RootState = ReturnType<typeof store.getState>;
