import { createContext } from 'react';
import type { ITrack } from '../../types/Track';

interface IPlayerContext {
  currentTrack: ITrack | null;
  isPlaying: boolean;
  playTrack: (track: ITrack) => void;
  stopTrack: () => void;
  setPlaying: (playing: boolean) => void;
}

export const PlayerContext = createContext<IPlayerContext>({
  currentTrack: null,
  isPlaying: false,
  playTrack: () => {},
  stopTrack: () => {},
  setPlaying: () => {},
});
