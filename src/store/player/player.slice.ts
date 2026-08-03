import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ITrack } from '../../types/Track';

export type PlayerState = {
  currentTrack: ITrack | null;
  isPlaying: boolean;
};

const initialState: PlayerState = {
  currentTrack: null,
  isPlaying: false,
};

export const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    playTrack: (state, action: PayloadAction<ITrack>) => {
      state.currentTrack = action.payload;
      state.isPlaying = true;
    },
    stopTrack: (state) => {
      state.isPlaying = false;
    },
    setPlaying: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload;
    },
  },
});

export const { reducer, actions } = playerSlice;
