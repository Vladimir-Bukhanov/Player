import { configureStore } from '@reduxjs/toolkit';
import { reducers } from './combineRedusers';
import { loadFavorites, saveFavorites } from './favorites/favorites.storage';

export const store = configureStore({
  reducer: reducers,
  preloadedState: {
    favorites: loadFavorites(),
  },
});

store.subscribe(() => {
  saveFavorites(store.getState().favorites);
});

export type RootState = ReturnType<typeof store.getState>;
