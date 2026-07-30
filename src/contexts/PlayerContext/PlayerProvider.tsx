import { useState } from 'react';
import type { ITrack } from '../../types/Track';
import { PlayerContext } from './PlayerContext';

interface IPlayerProvider {
  children: React.ReactNode;
}

export const PlayerProvider = ({ children }: IPlayerProvider) => {
  const [currentTrack, setCurrentTrack] = useState<ITrack | null>(null);

  const playTrack = (track: ITrack) => setCurrentTrack(track);

  return (
    <PlayerContext.Provider value={{ currentTrack, playTrack }}>
      {children}
    </PlayerContext.Provider>
  );
};
