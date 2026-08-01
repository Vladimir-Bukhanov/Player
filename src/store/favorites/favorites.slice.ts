import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ITrack } from '../../types/Track';

const initialState: ITrack[] = [];

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorites: (state, action: PayloadAction<ITrack>) => {
      const track = action.payload;
      const isExist = state.some((t) => t.id === track.id);

      if (isExist) {
        const index = state.findIndex((t) => t.id === track.id);
        if (index !== -1) {
          state.splice(index, 1);
        }
      } else {
        state.push(track);
      }
    },
  },
});

export const { reducer, actions } = favoritesSlice;
