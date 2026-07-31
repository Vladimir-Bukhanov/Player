import { useState } from 'react';
import type { ITrack } from '../../types/Track';
import { PlayerContext } from './PlayerContext';

interface IPlayerProvider {
  children: React.ReactNode;
}

export const PlayerProvider = ({ children }: IPlayerProvider) => {
  const [currentTrack, setCurrentTrack] = useState<ITrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playTrack = (track: ITrack) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const stopTrack = () => setIsPlaying(false);

  return (
    <PlayerContext.Provider
      value={{ currentTrack, isPlaying, playTrack, stopTrack }}
    >
      {children}
    </PlayerContext.Provider>
  );
};
