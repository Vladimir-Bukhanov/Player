import { createContext } from 'react';
import type { ITrack } from '../../types/Track';

interface IPlayerContext {
  currentTrack: ITrack | null;
  playTrack: (track: ITrack) => void;
}

export const PlayerContext = createContext<IPlayerContext>({
  currentTrack: null,
  playTrack: () => {},
});
