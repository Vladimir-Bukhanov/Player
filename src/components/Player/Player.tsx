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
  const { currentTrack, isPlaying, setPlaying } = usePlayerContext();
  const audioRef = useRef<HTMLAudioElement>(null);
  const ignoreEventsRef = useRef(false);

  const streamUrl = currentTrack
    ? getTrackStreamUrl(currentTrack.id)
    : undefined;

  useEffect(() => {
    if (!audioRef.current || !streamUrl) return;
    audioRef.current.load();
  }, [streamUrl]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    ignoreEventsRef.current = true;

    if (isPlaying && streamUrl) {
      void audio.play().finally(() => {
        ignoreEventsRef.current = false;
      });
    } else {
      audio.pause();
      ignoreEventsRef.current = false;
    }
  }, [isPlaying, streamUrl]);

  const syncPlaying = (playing: boolean) => {
    if (ignoreEventsRef.current) return;
    setPlaying(playing);
  };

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
        <audio
          ref={audioRef}
          controls
          src={streamUrl}
          onPlay={() => syncPlaying(true)}
          onPause={() => syncPlaying(false)}
          onEnded={() => syncPlaying(false)}
        />
      </div>
    </div>
  );
}
