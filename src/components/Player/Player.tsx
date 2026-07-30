import { useEffect, useRef } from 'react';
import CustomSelect from '../CustomSelect/CustomSelect';
import { usePlayerContext } from '../../hooks/usePlayer';
import { getTrackStreamUrl } from '../../utils/getTrackStreamUrl';
import styles from './Player.module.css';

const SORT_OPTIONS = [
  { value: 'popular', label: 'popular' },
  { value: 'recent', label: 'recent' },
];

export default function Player() {
  const { currentTrack } = usePlayerContext();
  const audioRef = useRef<HTMLAudioElement>(null);

  const streamUrl = currentTrack
    ? getTrackStreamUrl(currentTrack.id)
    : undefined;

  useEffect(() => {
    if (!audioRef.current || !streamUrl) return;

    audioRef.current.load();
    void audioRef.current.play();
  }, [streamUrl]);

  return (
    <div className={styles.player__container}>
      <div className={styles.sort__player}>
        <span className={styles.sort__label}>Sort by</span>
        <CustomSelect options={SORT_OPTIONS} placeholder="Select Item" />
      </div>
      <div className={styles.composition}>
        <p className={styles.player__title}>
          {currentTrack
            ? `${currentTrack.title} — ${currentTrack.user.name}`
            : 'Select a track to listen to'}
        </p>
        <audio ref={audioRef} controls src={streamUrl} />
      </div>
    </div>
  );
}
