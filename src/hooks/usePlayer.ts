import { useContext } from 'react';
import { PlayerContext } from '../contexts/PlayerContext/PlayerContext';

export const usePlayerContext = () => useContext(PlayerContext);
